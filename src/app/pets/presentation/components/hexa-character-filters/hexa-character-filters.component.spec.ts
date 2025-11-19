import { ComponentFixture, TestBed } from "@angular/core/testing";
import { signal, computed } from "@angular/core";
import { provideI18nTesting } from "../../../../core/i18n/i18n-testing.providers";
import { HexaCharacterSortStats } from "../../../shared/application/interfaces/hexa-character-sort.interface";
import { HexaCharacterBrowserStore } from "../../state/hexa-character-browser.store";
import { HexaCharacterFiltersComponent } from "./hexa-character-filters.component";

describe("HexaCharacterFiltersComponent", () => {
  let component: HexaCharacterFiltersComponent;
  let fixture: ComponentFixture<HexaCharacterFiltersComponent>;
  let mockStore: jasmine.SpyObj<HexaCharacterBrowserStore>;
  let sortSignal: ReturnType<typeof signal<{ by: HexaCharacterSortStats } | null>>;

  beforeEach(async () => {
    sortSignal = signal<{ by: HexaCharacterSortStats } | null>(null);
    const vmListSignal = computed(() => ({
      hexaCharacters: [],
      loading: false,
      loadingMore: false,
      maxHexaCharactersPerPage: 10,
      pagination: { page: 1, size: 10 },
      sort: sortSignal(),
      error: null,
    }));

    mockStore = jasmine.createSpyObj<HexaCharacterBrowserStore>("HexaCharacterBrowserStore", ["setSort"], {
      vmList: vmListSignal,
    });

    await TestBed.configureTestingModule({
      imports: [HexaCharacterFiltersComponent],
      providers: [provideI18nTesting(), { provide: HexaCharacterBrowserStore, useValue: mockStore }],
    }).compileComponents();

    fixture = TestBed.createComponent(HexaCharacterFiltersComponent);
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

  it("should have hexaCharacterSort property with all HexaCharacterSortStats values", () => {
    expect(component.hexaCharacterSort).toBe(HexaCharacterSortStats);
    expect(component.hexaCharacterSort.WEIGHT).toBe(HexaCharacterSortStats.WEIGHT);
    expect(component.hexaCharacterSort.HEIGHT).toBe(HexaCharacterSortStats.HEIGHT);
    expect(component.hexaCharacterSort.LENGTH).toBe(HexaCharacterSortStats.LENGTH);
    expect(component.hexaCharacterSort.NAME).toBe(HexaCharacterSortStats.NAME);
    expect(component.hexaCharacterSort.KIND).toBe(HexaCharacterSortStats.KIND);
  });

  it("should call setSort with sort value when setSelectedSort is called with new sort", () => {
    component.setSelectedSort(HexaCharacterSortStats.WEIGHT);
    expect(mockStore.setSort).toHaveBeenCalledWith({ by: HexaCharacterSortStats.WEIGHT });
  });

  it("should call setSort with null when setSelectedSort is called with already selected sort", () => {
    sortSignal.set({ by: HexaCharacterSortStats.WEIGHT });
    fixture.detectChanges();

    component.setSelectedSort(HexaCharacterSortStats.WEIGHT);
    expect(mockStore.setSort).toHaveBeenCalledWith(null);
  });

  it("should update selectedSort computed when store sort changes", () => {
    sortSignal.set(null);
    fixture.detectChanges();

    expect(component.selectedSort()).toBeNull();

    sortSignal.set({ by: HexaCharacterSortStats.HEIGHT });
    fixture.detectChanges();

    expect(component.selectedSort()?.by).toBe(HexaCharacterSortStats.HEIGHT);
  });

  it("should handle different sort selections", () => {
    const sortOptions = [
      HexaCharacterSortStats.WEIGHT,
      HexaCharacterSortStats.HEIGHT,
      HexaCharacterSortStats.LENGTH,
      HexaCharacterSortStats.NAME,
      HexaCharacterSortStats.KIND,
    ];

    sortOptions.forEach((sort) => {
      component.setSelectedSort(sort);
      expect(mockStore.setSort).toHaveBeenCalledWith({ by: sort });
    });
  });
});
