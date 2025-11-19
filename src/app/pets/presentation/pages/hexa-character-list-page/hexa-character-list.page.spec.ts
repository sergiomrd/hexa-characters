import { signal, computed } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Router } from "@angular/router";
import { provideI18nTesting } from "../../../../core/i18n/i18n-testing.providers";
import { HexaCharacter } from "../../../domain/entity/hexa-character/hexa-character.entity";
import { HexaCharacterHealthPoliciesFactory } from "../../../domain/factories/hexa-character-health-policies.factory";
import { mockHexaCharacter, createMockHexaCharacter } from "../../../domain/testing/mocks/hexa-character.mock";
import { HexaCharacterBrowserStore } from "../../state/hexa-character-browser.store";
import { HexaCharacterListPage } from "./hexa-character-list.page";

describe("HexaCharacterListPage", () => {
  let component: HexaCharacterListPage;
  let fixture: ComponentFixture<HexaCharacterListPage>;
  let mockStore: jasmine.SpyObj<HexaCharacterBrowserStore>;
  let mockRouter: jasmine.SpyObj<Router>;
  let hexaCharactersSignal: ReturnType<typeof signal<HexaCharacter[]>>;
  let loadingSignal: ReturnType<typeof signal<boolean>>;
  let loadingMoreSignal: ReturnType<typeof signal<boolean>>;
  let errorSignal: ReturnType<typeof signal<string | null>>;

  beforeEach(async () => {
    hexaCharactersSignal = signal<HexaCharacter[]>([]);
    loadingSignal = signal<boolean>(false);
    loadingMoreSignal = signal<boolean>(false);
    errorSignal = signal<string | null>(null);
    const vmListSignal = computed(() => ({
      hexaCharacters: hexaCharactersSignal(),
      loading: loadingSignal(),
      loadingMore: loadingMoreSignal(),
      maxHexaCharactersPerPage: 10,
      pagination: { page: 1, size: 10 },
      sort: null,
      error: errorSignal(),
    }));

    mockStore = jasmine.createSpyObj<HexaCharacterBrowserStore>(
      "HexaCharacterBrowserStore",
      ["listHexaCharacters", "loadHexaCharacterOfTheDay", "loadMoreHexaCharacters"],
      {
        vmList: vmListSignal,
      }
    );

    mockRouter = jasmine.createSpyObj<Router>("Router", ["navigate"]);

    await TestBed.configureTestingModule({
      imports: [HexaCharacterListPage],
      providers: [
        provideI18nTesting(),
        { provide: HexaCharacterBrowserStore, useValue: mockStore },
        { provide: Router, useValue: mockRouter },
        HexaCharacterHealthPoliciesFactory,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HexaCharacterListPage);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it("should call listHexaCharacters on init", () => {
    fixture.detectChanges();
    expect(mockStore.listHexaCharacters).toHaveBeenCalled();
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

  it("should call loadHexaCharacterOfTheDay when button is clicked", () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector("button");
    button?.click();
    expect(mockStore.loadHexaCharacterOfTheDay).toHaveBeenCalled();
  });

  it("should display error message when viewModel has error", () => {
    errorSignal.set("Failed to load hexa characters");
    hexaCharactersSignal.set([]);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Error: Failed to load hexa characters");
  });

  it("should display loading message when viewModel is loading", () => {
    loadingSignal.set(true);
    hexaCharactersSignal.set([]);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Loading pets...");
  });

  it("should display 'No pets found' when hexa characters array is empty", () => {
    hexaCharactersSignal.set([]);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("No pets found");
  });

  it("should display hexa character cards when hexa characters are available", () => {
    const hexaCharacters = [mockHexaCharacter, createMockHexaCharacter({ id: 2, name: "Another Hexa Character" })];
    hexaCharactersSignal.set(hexaCharacters);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll("app-pet-card");
    expect(cards.length).toBe(2);
  });

  it("should call navigateToDetail with hexa character id when hexa character card is clicked", () => {
    hexaCharactersSignal.set([mockHexaCharacter]);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const card = compiled.querySelector("app-pet-card") as HTMLElement;
    card?.click();
    expect(mockRouter.navigate).toHaveBeenCalledWith(["/hexa-characters-home/detail", mockHexaCharacter.id]);
  });

  it("should display 'Load more' button when hexa characters length >= maxHexaCharactersPerPage", () => {
    const hexaCharacters = Array.from({ length: 10 }, (_, i) => createMockHexaCharacter({ id: i + 1 }));
    hexaCharactersSignal.set(hexaCharacters);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(compiled.querySelectorAll("button"));
    const loadMoreButton = buttons.find((btn) => btn.textContent?.trim() === "Load more");
    expect(loadMoreButton).toBeTruthy();
  });

  it("should not display 'Load more' button when hexa characters length < maxHexaCharactersPerPage", () => {
    hexaCharactersSignal.set([mockHexaCharacter]);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(compiled.querySelectorAll("button"));
    const loadMoreButton = buttons.find((btn) => btn.textContent?.trim() === "Load more");
    expect(loadMoreButton).toBeFalsy();
  });

  it("should call loadMoreHexaCharacters when 'Load more' button is clicked", () => {
    const hexaCharacters = Array.from({ length: 10 }, (_, i) => createMockHexaCharacter({ id: i + 1 }));
    hexaCharactersSignal.set(hexaCharacters);
    loadingSignal.set(false);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(compiled.querySelectorAll("button"));
    const loadMoreButton = buttons.find((btn) => btn.textContent?.trim() === "Load more");
    loadMoreButton?.click();
    expect(mockStore.loadMoreHexaCharacters).toHaveBeenCalled();
  });

  it("should disable 'Load more' button when loadingMore is true", () => {
    const hexaCharacters = Array.from({ length: 10 }, (_, i) => createMockHexaCharacter({ id: i + 1 }));
    hexaCharactersSignal.set(hexaCharacters);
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
    const hexaCharacters = Array.from({ length: 10 }, (_, i) => createMockHexaCharacter({ id: i + 1 }));
    hexaCharactersSignal.set(hexaCharacters);
    loadingSignal.set(false);
    loadingMoreSignal.set(true);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Loading...");
  });

  it("should update view when viewModel changes", () => {
    hexaCharactersSignal.set([]);
    loadingSignal.set(true);
    loadingMoreSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    let compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Loading pets...");

    loadingSignal.set(false);
    hexaCharactersSignal.set([mockHexaCharacter]);
    fixture.detectChanges();

    compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll("app-pet-card");
    expect(cards.length).toBe(1);
  });
});
