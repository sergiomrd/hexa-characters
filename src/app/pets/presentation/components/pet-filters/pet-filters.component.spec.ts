import { ComponentFixture, TestBed } from "@angular/core/testing";
import { signal, computed } from "@angular/core";
import { provideI18nTesting } from "../../../../core/i18n/i18n-testing.providers";
import { PetSortStats } from "../../../shared/application/interfaces/pet-sort.interface";
import { PetBrowserStore } from "../../state/pet-browser.store";
import { PetFiltersComponent } from "./pet-filters.component";

describe("PetFiltersComponent", () => {
  let component: PetFiltersComponent;
  let fixture: ComponentFixture<PetFiltersComponent>;
  let mockStore: jasmine.SpyObj<PetBrowserStore>;
  let sortSignal: ReturnType<typeof signal<{ by: PetSortStats } | null>>;

  beforeEach(async () => {
    sortSignal = signal<{ by: PetSortStats } | null>(null);
    const vmListSignal = computed(() => ({
      pets: [],
      loading: false,
      loadingMore: false,
      maxPetsPerPage: 10,
      pagination: { page: 1, size: 10 },
      sort: sortSignal(),
      error: null,
    }));

    mockStore = jasmine.createSpyObj<PetBrowserStore>("PetBrowserStore", ["setSort"], {
      vmList: vmListSignal,
    });

    await TestBed.configureTestingModule({
      imports: [PetFiltersComponent],
      providers: [provideI18nTesting(), { provide: PetBrowserStore, useValue: mockStore }],
    }).compileComponents();

    fixture = TestBed.createComponent(PetFiltersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should display all sort filter chips", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const chips = compiled.querySelectorAll("app-pet-chip");
    expect(chips.length).toBe(5);
  });

  it("should display Weight chip", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Weight");
  });

  it("should display Height chip", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Height");
  });

  it("should display Length chip", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Length");
  });

  it("should display Name chip", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Name");
  });

  it("should display Kind chip", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Kind");
  });

  it("should have petSort property with all PetSortStats values", () => {
    expect(component.petSort).toBe(PetSortStats);
    expect(component.petSort.WEIGHT).toBe(PetSortStats.WEIGHT);
    expect(component.petSort.HEIGHT).toBe(PetSortStats.HEIGHT);
    expect(component.petSort.LENGTH).toBe(PetSortStats.LENGTH);
    expect(component.petSort.NAME).toBe(PetSortStats.NAME);
    expect(component.petSort.KIND).toBe(PetSortStats.KIND);
  });

  it("should call setSort with sort value when setSelectedSort is called with new sort", () => {
    component.setSelectedSort(PetSortStats.WEIGHT);
    expect(mockStore.setSort).toHaveBeenCalledWith({ by: PetSortStats.WEIGHT });
  });

  it("should call setSort with null when setSelectedSort is called with already selected sort", () => {
    sortSignal.set({ by: PetSortStats.WEIGHT });
    fixture.detectChanges();

    component.setSelectedSort(PetSortStats.WEIGHT);
    expect(mockStore.setSort).toHaveBeenCalledWith(null);
  });

  it("should update selectedSort computed when store sort changes", () => {
    sortSignal.set(null);
    fixture.detectChanges();

    expect(component.selectedSort()).toBeNull();

    sortSignal.set({ by: PetSortStats.HEIGHT });
    fixture.detectChanges();

    expect(component.selectedSort()?.by).toBe(PetSortStats.HEIGHT);
  });

  it("should handle different sort selections", () => {
    const sortOptions = [
      PetSortStats.WEIGHT,
      PetSortStats.HEIGHT,
      PetSortStats.LENGTH,
      PetSortStats.NAME,
      PetSortStats.KIND,
    ];

    sortOptions.forEach((sort) => {
      component.setSelectedSort(sort);
      expect(mockStore.setSort).toHaveBeenCalledWith({ by: sort });
    });
  });
});
