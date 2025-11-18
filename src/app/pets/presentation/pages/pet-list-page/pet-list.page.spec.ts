import { signal, computed } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Router } from "@angular/router";
import { provideI18nTesting } from "../../../../core/i18n/i18n-testing.providers";
import { Pet } from "../../../domain/entity/pet/pet.entity";
import { PetHealthPoliciesFactory } from "../../../domain/factories/pet-health-policies.factory";
import { mockPet, createMockPet } from "../../../domain/testing/mocks/pet.mock";
import { PetBrowserStore } from "../../state/pet-browser.store";
import { PetListPage } from "./pet-list.page";

describe("PetListPage", () => {
  let component: PetListPage;
  let fixture: ComponentFixture<PetListPage>;
  let mockStore: jasmine.SpyObj<PetBrowserStore>;
  let mockRouter: jasmine.SpyObj<Router>;
  let petsSignal: ReturnType<typeof signal<Pet[]>>;
  let loadingSignal: ReturnType<typeof signal<boolean>>;
  let loadingMoreSignal: ReturnType<typeof signal<boolean>>;
  let errorSignal: ReturnType<typeof signal<string | null>>;

  beforeEach(async () => {
    petsSignal = signal<Pet[]>([]);
    loadingSignal = signal<boolean>(false);
    loadingMoreSignal = signal<boolean>(false);
    errorSignal = signal<string | null>(null);
    const vmListSignal = computed(() => ({
      pets: petsSignal(),
      loading: loadingSignal(),
      loadingMore: loadingMoreSignal(),
      maxPetsPerPage: 10,
      pagination: { page: 1, size: 10 },
      sort: null,
      error: errorSignal(),
    }));

    mockStore = jasmine.createSpyObj<PetBrowserStore>(
      "PetBrowserStore",
      ["listPets", "loadPetOfTheDay", "loadMorePets"],
      {
        vmList: vmListSignal,
      }
    );

    mockRouter = jasmine.createSpyObj<Router>("Router", ["navigate"]);

    await TestBed.configureTestingModule({
      imports: [PetListPage],
      providers: [
        provideI18nTesting(),
        { provide: PetBrowserStore, useValue: mockStore },
        { provide: Router, useValue: mockRouter },
        PetHealthPoliciesFactory,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PetListPage);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it("should call listPets on init", () => {
    fixture.detectChanges();
    expect(mockStore.listPets).toHaveBeenCalled();
  });

  it("should display pet filters component", () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const filters = compiled.querySelector("app-pet-filters");
    expect(filters).toBeTruthy();
  });

  it("should display 'Pet of the day' button", () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector("button");
    expect(button?.textContent?.trim()).toBe("Pet of the day");
  });

  it("should call loadPetOfTheDay when button is clicked", () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector("button");
    button?.click();
    expect(mockStore.loadPetOfTheDay).toHaveBeenCalled();
  });

  it("should display error message when viewModel has error", () => {
    errorSignal.set("Failed to load pets");
    petsSignal.set([]);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Error: Failed to load pets");
  });

  it("should display loading message when viewModel is loading", () => {
    loadingSignal.set(true);
    petsSignal.set([]);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Loading pets...");
  });

  it("should display 'No pets found' when pets array is empty", () => {
    petsSignal.set([]);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("No pets found");
  });

  it("should display pet cards when pets are available", () => {
    const pets = [mockPet, createMockPet({ id: 2, name: "Another Pet" })];
    petsSignal.set(pets);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll("app-pet-card");
    expect(cards.length).toBe(2);
  });

  it("should call navigateToDetail with pet id when pet card is clicked", () => {
    petsSignal.set([mockPet]);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const card = compiled.querySelector("app-pet-card") as HTMLElement;
    card?.click();
    expect(mockRouter.navigate).toHaveBeenCalledWith(["/pets-home/detail", mockPet.id]);
  });

  it("should display 'Load more' button when pets length >= maxPetsPerPage", () => {
    const pets = Array.from({ length: 10 }, (_, i) => createMockPet({ id: i + 1 }));
    petsSignal.set(pets);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(compiled.querySelectorAll("button"));
    const loadMoreButton = buttons.find((btn) => btn.textContent?.trim() === "Load more");
    expect(loadMoreButton).toBeTruthy();
  });

  it("should not display 'Load more' button when pets length < maxPetsPerPage", () => {
    petsSignal.set([mockPet]);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(compiled.querySelectorAll("button"));
    const loadMoreButton = buttons.find((btn) => btn.textContent?.trim() === "Load more");
    expect(loadMoreButton).toBeFalsy();
  });

  it("should call loadMorePets when 'Load more' button is clicked", () => {
    const pets = Array.from({ length: 10 }, (_, i) => createMockPet({ id: i + 1 }));
    petsSignal.set(pets);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(compiled.querySelectorAll("button"));
    const loadMoreButton = buttons.find((btn) => btn.textContent?.trim() === "Load more");
    loadMoreButton?.click();
    expect(mockStore.loadMorePets).toHaveBeenCalled();
  });

  it("should disable 'Load more' button when loadingMore is true", () => {
    const pets = Array.from({ length: 10 }, (_, i) => createMockPet({ id: i + 1 }));
    petsSignal.set(pets);
    loadingSignal.set(false);
    loadingMoreSignal.set(true);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(compiled.querySelectorAll("button"));
    const loadMoreButton = buttons.find(
      (btn) => btn.textContent?.trim() === "Load more" || btn.textContent?.trim() === "Loading..."
    );
    expect(loadMoreButton).toBeTruthy();
    expect(loadMoreButton?.hasAttribute("disabled")).toBe(true);
  });

  it("should display 'Loading...' text when loadingMore is true", () => {
    const pets = Array.from({ length: 10 }, (_, i) => createMockPet({ id: i + 1 }));
    petsSignal.set(pets);
    loadingSignal.set(false);
    loadingMoreSignal.set(true);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Loading...");
  });

  it("should update view when viewModel changes", () => {
    petsSignal.set([]);
    loadingSignal.set(true);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    let compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Loading pets...");

    loadingSignal.set(false);
    petsSignal.set([mockPet]);
    fixture.detectChanges();

    compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll("app-pet-card");
    expect(cards.length).toBe(1);
  });
});
