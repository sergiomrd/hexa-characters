import { signal, computed } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router, ActivatedRouteSnapshot } from "@angular/router";
import { provideI18nTesting } from "../../../../core/i18n/i18n-testing.providers";
import { Pet } from "../../../domain/entity/pet/pet.entity";
import { PetHealthPoliciesFactory } from "../../../domain/factories/pet-health-policies.factory";
import { mockPet } from "../../../domain/testing/mocks/pet.mock";
import { PetDetailStore } from "../../state/pet-detail.store";
import { PetDetailPage } from "./pet-detail.page";

describe("PetDetailPage", () => {
  let component: PetDetailPage;
  let fixture: ComponentFixture<PetDetailPage>;
  let mockStore: jasmine.SpyObj<PetDetailStore>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockActivatedRoute: Partial<ActivatedRoute>;
  let petSignal: ReturnType<typeof signal<Pet | null>>;
  let loadingSignal: ReturnType<typeof signal<boolean>>;
  let errorSignal: ReturnType<typeof signal<string | null>>;

  beforeEach(async () => {
    petSignal = signal<Pet | null>(null);
    loadingSignal = signal<boolean>(false);
    errorSignal = signal<string | null>(null);
    const vmDetailSignal = computed(() => ({
      pet: petSignal(),
      loading: loadingSignal(),
      error: errorSignal(),
    }));

    mockStore = jasmine.createSpyObj<PetDetailStore>("PetDetailStore", ["loadPetById"], {
      vmDetail: vmDetailSignal,
    });

    mockRouter = jasmine.createSpyObj<Router>("Router", ["navigate"]);

    const mockSnapshot = {
      params: { id: "1" },
    } as unknown as ActivatedRouteSnapshot;

    mockActivatedRoute = {
      snapshot: mockSnapshot,
    };

    await TestBed.configureTestingModule({
      imports: [PetDetailPage],
      providers: [
        provideI18nTesting(),
        { provide: PetDetailStore, useValue: mockStore },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        PetHealthPoliciesFactory,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PetDetailPage);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it("should call loadPetById on init with id from route", () => {
    fixture.detectChanges();
    expect(mockStore.loadPetById).toHaveBeenCalled();
    const callArgs = mockStore.loadPetById.calls.mostRecent().args[0] as unknown as string;
    expect(callArgs).toBe("1");
  });

  it("should call loadPetById with different route params", () => {
    const mockSnapshot = {
      params: { id: "5" },
    } as unknown as ActivatedRouteSnapshot;

    mockActivatedRoute.snapshot = mockSnapshot;
    fixture = TestBed.createComponent(PetDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(mockStore.loadPetById).toHaveBeenCalled();
    const callArgs = mockStore.loadPetById.calls.mostRecent().args[0] as unknown as string;
    expect(callArgs).toBe("5");
  });

  it("should display error message when viewModel has error", () => {
    errorSignal.set("Pet not found");
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Error: Pet not found");
  });

  it("should display loading message when viewModel is loading", () => {
    loadingSignal.set(true);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Loading pet...");
  });

  it("should display pet widget when pet is available", () => {
    petSignal.set(mockPet);
    loadingSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const widget = compiled.querySelector("app-pet-widget");
    expect(widget).toBeTruthy();
  });

  it("should display 'No pet found' when pet is null and not loading", () => {
    petSignal.set(null);
    loadingSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("No pet found");
  });

  it("should update view when viewModel changes", () => {
    petSignal.set(null);
    loadingSignal.set(true);
    errorSignal.set(null);
    fixture.detectChanges();

    let compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Loading pet...");

    loadingSignal.set(false);
    petSignal.set(mockPet);
    fixture.detectChanges();

    compiled = fixture.nativeElement as HTMLElement;
    const widget = compiled.querySelector("app-pet-widget");
    expect(widget).toBeTruthy();
  });
});
