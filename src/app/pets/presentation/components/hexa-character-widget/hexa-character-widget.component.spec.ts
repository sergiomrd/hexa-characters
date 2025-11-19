import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Cat } from "../../../domain/entity/cat/cat.entity";
import { Dog } from "../../../domain/entity/dog/dog.entity";
import { HexaCharacterHealth } from "../../../domain/enums/hexa-character-health.enum";
import { HexaCharacterKind } from "../../../domain/enums/hexa-character-kind.enum";
import { HexaCharacterHealthPoliciesFactory } from "../../../domain/factories/hexa-character-health-policies.factory";
import { createMockHexaCharacter, mockHexaCharacter } from "../../../domain/testing/mocks/hexa-character.mock";
import { provideI18nTesting } from "../../../../core/i18n/i18n-testing.providers";
import { HealthColorPipe } from "../../pipes/health-color/health-color.pipe";
import { HexaCharacterWidgetComponent } from "./hexa-character-widget.component";

describe("HexaCharacterWidgetComponent", () => {
  let component: HexaCharacterWidgetComponent;
  let fixture: ComponentFixture<HexaCharacterWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HexaCharacterWidgetComponent],
      providers: [provideI18nTesting(), HealthColorPipe, HexaCharacterHealthPoliciesFactory],
    }).compileComponents();

    fixture = TestBed.createComponent(HexaCharacterWidgetComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    fixture.componentRef.setInput("pet", mockHexaCharacter);
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it("should display pet name", () => {
    const hexaCharacter = createMockHexaCharacter({ name: "Fluffy" });
    fixture.componentRef.setInput("pet", hexaCharacter);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const nameElement = compiled.querySelector("h3");
    expect(nameElement?.textContent?.trim()).toBe("Fluffy");
  });

  it("should display pet image with correct src and alt", () => {
    const hexaCharacter = createMockHexaCharacter({
      name: "Test Pet",
      photoUrl: "https://example.com/test.jpg",
    });
    fixture.componentRef.setInput("pet", hexaCharacter);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const imgElement = compiled.querySelector("img");
    expect(imgElement?.getAttribute("src")).toBe("https://example.com/test.jpg");
    expect(imgElement?.getAttribute("alt")).toBe("Test Pet");
  });

  it("should display pet description", () => {
    const hexaCharacter = createMockHexaCharacter({ description: "A friendly pet" });
    fixture.componentRef.setInput("pet", hexaCharacter);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Description");
    expect(compiled.textContent).toContain("A friendly pet");
  });

  it("should display weight trait", () => {
    const hexaCharacter = createMockHexaCharacter({ weight: 15 });
    fixture.componentRef.setInput("pet", hexaCharacter);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const weightText = compiled.textContent;
    expect(weightText).toContain("Weight");
    expect(weightText).toContain("15 kg");
  });

  it("should display height trait", () => {
    const hexaCharacter = createMockHexaCharacter({ height: 20 });
    fixture.componentRef.setInput("pet", hexaCharacter);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const heightText = compiled.textContent;
    expect(heightText).toContain("Height");
    expect(heightText).toContain("20 cm");
  });

  it("should display length trait", () => {
    const hexaCharacter = createMockHexaCharacter({ length: 30 });
    fixture.componentRef.setInput("pet", hexaCharacter);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const lengthText = compiled.textContent;
    expect(lengthText).toContain("Length");
    expect(lengthText).toContain("30 cm");
  });

  it("should display health trait", () => {
    const hexaCharacter = createMockHexaCharacter();
    fixture.componentRef.setInput("pet", hexaCharacter);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const healthText = compiled.textContent;
    expect(healthText).toContain("Health");
  });

  describe("isCat computed", () => {
    it("should return true for cat pets", () => {
      const cat = new Cat({
        id: 1,
        name: "Fluffy",
        kind: HexaCharacterKind.CAT,
        weight: 5,
        height: 3,
        length: 4,
        photoUrl: "https://example.com/cat.jpg",
        description: "A cat",
        health: 0.5,
        numberOfLives: 9,
      });
      fixture.componentRef.setInput("pet", cat);
      fixture.detectChanges();

      expect(component.isCat()).toBe(true);
    });

    it("should return false for dog pets", () => {
      const dog = new Dog({
        id: 1,
        name: "Rex",
        kind: HexaCharacterKind.DOG,
        weight: 10,
        height: 5,
        length: 8,
        photoUrl: "https://example.com/dog.jpg",
        description: "A dog",
        health: 0.5,
      });
      fixture.componentRef.setInput("pet", dog);
      fixture.detectChanges();

      expect(component.isCat()).toBe(false);
    });
  });

  describe("lives computed", () => {
    it("should return number of lives for cat pets", () => {
      const cat = new Cat({
        id: 1,
        name: "Fluffy",
        kind: HexaCharacterKind.CAT,
        weight: 5,
        height: 3,
        length: 4,
        photoUrl: "https://example.com/cat.jpg",
        description: "A cat",
        health: 0.5,
        numberOfLives: 7,
      });
      fixture.componentRef.setInput("pet", cat);
      fixture.detectChanges();

      expect(component.lives()).toBe("7");
    });

    it("should return '0' for non-cat pets", () => {
      const dog = new Dog({
        id: 1,
        name: "Rex",
        kind: HexaCharacterKind.DOG,
        weight: 10,
        height: 5,
        length: 8,
        photoUrl: "https://example.com/dog.jpg",
        description: "A dog",
        health: 0.5,
      });
      fixture.componentRef.setInput("pet", dog);
      fixture.detectChanges();

      expect(component.lives()).toBe("0");
    });
  });

  describe("health computed", () => {
    it("should evaluate health using HexaCharacterHealthEvaluationService", () => {
      const hexaCharacter = createMockHexaCharacter();
      fixture.componentRef.setInput("pet", hexaCharacter);
      fixture.detectChanges();

      const health = component.health();
      expect(health).toBeDefined();
      expect([HexaCharacterHealth.UNHEALTHY, HexaCharacterHealth.HEALTHY, HexaCharacterHealth.VERY_HEALTHY]).toContain(health);
    });
  });

  describe("healthColor computed", () => {
    it("should transform health to color using HealthColorPipe", () => {
      const hexaCharacter = createMockHexaCharacter();
      fixture.componentRef.setInput("pet", hexaCharacter);
      fixture.detectChanges();

      const color = component.healthColor();
      expect(color).toBeDefined();
      expect(["red", "yellow", "green", "gray"]).toContain(color);
    });
  });

  describe("conditional rendering", () => {
    it("should display number of lives trait for cats", () => {
      const cat = new Cat({
        id: 1,
        name: "Fluffy",
        kind: HexaCharacterKind.CAT,
        weight: 5,
        height: 3,
        length: 4,
        photoUrl: "https://example.com/cat.jpg",
        description: "A cat",
        health: 0.5,
        numberOfLives: 9,
      });
      fixture.componentRef.setInput("pet", cat);
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const livesText = compiled.textContent;
      expect(livesText).toContain("Number of Lives");
      expect(livesText).toContain("9");
    });

    it("should not display number of lives trait for dogs", () => {
      const dog = new Dog({
        id: 1,
        name: "Rex",
        kind: HexaCharacterKind.DOG,
        weight: 10,
        height: 5,
        length: 8,
        photoUrl: "https://example.com/dog.jpg",
        description: "A dog",
        health: 0.5,
      });
      fixture.componentRef.setInput("pet", dog);
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const livesText = compiled.textContent;
      expect(livesText).not.toContain("Number of Lives");
    });
  });

  describe("pet input", () => {
    it("should update computed properties when pet input changes", () => {
      const pet1 = createMockHexaCharacter({ name: "Pet 1", weight: 10 });
      fixture.componentRef.setInput("pet", pet1);
      fixture.detectChanges();

      expect(component.pet().name).toBe("Pet 1");
      expect(component.pet().weight).toBe(10);

      const pet2 = createMockHexaCharacter({ name: "Pet 2", weight: 20 });
      fixture.componentRef.setInput("pet", pet2);
      fixture.detectChanges();

      expect(component.pet().name).toBe("Pet 2");
      expect(component.pet().weight).toBe(20);
    });
  });
});
