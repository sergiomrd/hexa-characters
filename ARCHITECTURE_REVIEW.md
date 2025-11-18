# Architecture Review - Clean Architecture, Hexagonal & DDD

## 📋 Resumen Ejecutivo

El proyecto muestra una buena base arquitectónica con separación de capas (Domain, Application, Infrastructure, Presentation), pero presenta varias violaciones de principios de Clean Architecture, Arquitectura Hexagonal y DDD que deben corregirse.

---

## 🔴 Problemas Críticos Identificados

### 1. **Violación de Dependency Inversion Principle (DIP) en Domain Layer**

**Ubicación**: `src/app/pets/domain/entity/cat/cat.entity.ts` y `dog.entity.ts`

**Problema**:

```typescript
// ❌ INCORRECTO - Instanciación directa en entidades
healthTier(): PetHealth {
  return new CatHealthPolicy().evaluate(this);
}
```

Las entidades del dominio están instanciando directamente las políticas, violando el principio de inversión de dependencias. El dominio no debería conocer implementaciones concretas.

**Solución**:

- Las entidades NO deben instanciar políticas directamente
- Crear un servicio de dominio `PetHealthEvaluationService` que use el factory
- Inyectar el servicio en las entidades mediante constructor (si es necesario) o mejor aún, evaluar la salud desde fuera de la entidad

---

### 2. **LocalStorage en Capa de Presentación**

**Ubicación**: `src/app/shared/presentation/storages/local.storage.ts`

**Problema**:
El `LocalStorage` está en la capa de presentación, pero debería estar en Infrastructure como un adaptador secundario (puerto de salida).

**Solución**:

- Crear un puerto `StoragePort` en Domain o Application
- Implementar `LocalStorageAdapter` en Infrastructure
- El store debería usar un servicio de aplicación que orqueste la persistencia

---

### 3. **Interfaces de Application en Domain Port**

**Ubicación**: `src/app/pets/domain/ports/pets-repository.port.ts`

**Problema**:

```typescript
// ❌ INCORRECTO - El puerto del dominio depende de interfaces de Application
import { PageResult, Pagination, Sort } from "../../application/interfaces/pets-filters.interface";

export interface PetsRepositoryPort {
  listPets(pagination: Pagination, sort: Sort | null): Observable<PageResult<Pet>>;
}
```

Los puertos del dominio NO deben depender de capas externas (Application). Esto viola la regla de dependencias de Clean Architecture.

**Solución**:

- Crear tipos/interfaces en Domain para `Pagination`, `Sort`, `PageResult`
- O mejor aún, crear Value Objects en Domain
- La capa Application puede mapear sus DTOs a los tipos del dominio

---

### 4. **PetHealthAdapter en Capa de Presentación**

**Ubicación**: `src/app/pets/presentation/adapters/pet-health.adapter.ts`

**Problema**:
El adaptador de salud está en Presentation, pero es lógica de dominio/aplicación. Los adaptadores de presentación deberían ser solo para transformar datos de dominio a formatos de UI.

**Solución**:

- Mover a Application como `PetHealthEvaluationService` o `EvaluatePetHealthUseCase`
- O mantenerlo en Domain como servicio de dominio
- Presentation solo debería consumir este servicio

---

### 5. **Stores con Lógica de Persistencia y Orquestación**

**Ubicación**: `src/app/pets/presentation/state/pet-browser.store.ts`

**Problema**:
Los stores están:

- Orquestando casos de uso directamente
- Gestionando persistencia (localStorage)
- Conteniendo lógica de negocio (paginación, filtros)

**Solución**:

- Crear servicios de aplicación que orquesten los casos de uso
- Los stores solo deberían gestionar estado de UI
- La persistencia debería estar en un servicio de aplicación que use el StoragePort

---

### 6. **Falta de Value Objects (DDD)**

**Problema**:
Conceptos como `Pagination`, `Sort` son primitivos cuando deberían ser Value Objects con validación y comportamiento.

**Solución**:

- Crear `Pagination` como Value Object en Domain
- Crear `Sort` como Value Object en Domain
- Estos VOs deberían tener validación y métodos de negocio

---

### 7. **Falta de Excepciones de Dominio**

**Problema**:
No hay excepciones específicas del dominio. Se usan `Error` genéricos.

**Solución**:

- Crear excepciones de dominio: `PetNotFoundException`, `InvalidPetDataException`, etc.
- Estas excepciones deberían estar en Domain

---

### 8. **Providers Dispersos en Routes**

**Ubicación**: `src/app/app.routes.ts`

**Problema**:
La configuración de providers está mezclada con las rutas, dificultando el mantenimiento.

**Solución**:

- Crear funciones provider específicas por feature: `providePetsFeature()`
- Centralizar la configuración de dependencias

---

### 9. **Falta de Servicios de Aplicación para Orquestación**

**Problema**:
Los stores están orquestando directamente los casos de uso. Debería haber servicios de aplicación que coordinen múltiples casos de uso.

**Solución**:

- Crear `PetBrowserService` en Application que orqueste:
  - Carga de pets
  - Persistencia de filtros
  - Gestión de paginación
- El store solo consume el servicio de aplicación

---

### 10. **Mapper en Infrastructure con Lógica de Dominio**

**Ubicación**: `src/app/pets/infraestructure/mappers/pet.mapper.ts`

**Problema**:
El mapper está estableciendo `health: 0` que es un valor por defecto incorrecto. El health debería calcularse en el dominio.

**Solución**:

- El mapper solo debería mapear datos primitivos
- El cálculo de health se hace en la entidad (ya está bien)
- Eliminar el campo `health` del mapper si no viene del DTO

---

## ✅ Aspectos Positivos

1. ✅ Separación clara de capas (Domain, Application, Infrastructure, Presentation)
2. ✅ Uso de puertos (interfaces) para abstraer implementaciones
3. ✅ Factories para creación de entidades
4. ✅ Uso de signals de Angular
5. ✅ ViewModels para separar modelo de dominio de modelo de presentación
6. ✅ Uso de casos de uso (Use Cases)
7. ✅ Mappers para transformar DTOs a entidades de dominio

---

## 🎯 Recomendaciones de Mejora Prioritarias

### Prioridad ALTA

1. **Mover tipos de Application fuera del puerto de Domain**
   - Crear tipos en Domain o Value Objects
   - El puerto debe ser independiente

2. **Eliminar instanciación directa de políticas en entidades**
   - Crear servicio de dominio para evaluación de salud
   - Las entidades no deben conocer implementaciones concretas

3. **Mover LocalStorage a Infrastructure**
   - Crear StoragePort en Domain/Application
   - Implementar LocalStorageAdapter en Infrastructure

### Prioridad MEDIA

4. **Crear servicios de aplicación para orquestación**
   - Extraer lógica de orquestación de los stores
   - Los stores solo gestionan estado de UI

5. **Mover PetHealthAdapter a Application/Domain**
   - Es lógica de negocio, no de presentación

6. **Crear Value Objects para Pagination y Sort**
   - Encapsular validación y comportamiento

### Prioridad BAJA

7. **Crear excepciones de dominio**
   - Mejorar manejo de errores con tipos específicos

8. **Centralizar providers**
   - Crear funciones provider por feature

---

## 📐 Estructura Propuesta Mejorada

```
src/app/pets/
├── domain/
│   ├── entities/
│   │   ├── pet/
│   │   ├── cat/
│   │   └── dog/
│   ├── value-objects/          # 🆕 NUEVO
│   │   ├── pagination.vo.ts
│   │   └── sort.vo.ts
│   ├── ports/
│   │   ├── pets-repository.port.ts  # 🔄 Usar tipos de domain
│   │   └── storage.port.ts           # 🆕 NUEVO
│   ├── services/
│   │   ├── health-policy.service.ts
│   │   └── pet-health-evaluation.service.ts  # 🆕 NUEVO
│   ├── exceptions/              # 🆕 NUEVO
│   │   ├── pet-not-found.exception.ts
│   │   └── invalid-pet-data.exception.ts
│   ├── policies/
│   ├── factories/
│   └── enums/
├── application/
│   ├── services/                # 🆕 NUEVO
│   │   └── pet-browser.service.ts
│   ├── use-cases/
│   ├── interfaces/             # 🔄 Mover tipos a domain
│   └── tokens/
├── infrastructure/
│   ├── adapters/
│   │   ├── pet-http.adapter.ts
│   │   └── local-storage.adapter.ts  # 🆕 NUEVO (movido desde presentation)
│   ├── dto/
│   └── mappers/
└── presentation/
    ├── components/
    ├── pages/
    ├── state/                   # 🔄 Simplificar, solo estado UI
    └── view-models/
```

---

## 🔧 Ejemplo de Refactorización

### Antes (❌):

```typescript
// domain/entity/cat/cat.entity.ts
healthTier(): PetHealth {
  return new CatHealthPolicy().evaluate(this); // ❌ Dependencia concreta
}
```

### Después (✅):

```typescript
// domain/services/pet-health-evaluation.service.ts
@Injectable()
export class PetHealthEvaluationService {
  constructor(private readonly healthPoliciesFactory: PetHealthPoliciesFactory) {}

  evaluate(pet: Pet): PetHealth {
    const policy = this.healthPoliciesFactory.create(pet.kind());
    return policy.evaluate(pet);
  }
}

// domain/entity/cat/cat.entity.ts
// La entidad NO evalúa salud directamente
// Se evalúa desde fuera usando el servicio
```

---

## 📚 Referencias

- [Clean Architecture - Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Hexagonal Architecture - Alistair Cockburn](https://alistair.cockburn.us/hexagonal-architecture/)
- [Domain-Driven Design - Eric Evans](https://www.domainlanguage.com/ddd/)

---

## 🎓 Conclusión

El proyecto tiene una base sólida pero necesita refactorizaciones importantes para cumplir completamente con los principios de Clean Architecture, Hexagonal Architecture y DDD. Las mejoras propuestas mejorarán la mantenibilidad, testabilidad y escalabilidad del código.
