import { signal, computed } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router, ActivatedRouteSnapshot } from "@angular/router";
import { provideI18nTesting } from "../../../../core/i18n/i18n-testing.providers";
import { HexaCharacter } from "../../../domain/entity/hexa-character/hexa-character.entity";
import { HexaCharacterHealthPoliciesFactory } from "../../../domain/factories/hexa-character-health-policies.factory";
import { mockHexaCharacter } from "../../../domain/testing/mocks/hexa-character.mock";
import { HexaCharacterDetailStore } from "../../state/hexa-character-detail.store";
import { HexaCharacterDetailPage } from "./hexa-character-detail.page";

describe("HexaCharacterDetailPage", () => {
  let component: HexaCharacterDetailPage;
  let fixture: ComponentFixture<HexaCharacterDetailPage>;
  let mockStore: jasmine.SpyObj<HexaCharacterDetailStore>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockActivatedRoute: Partial<ActivatedRoute>;
  let hexaCharacterSignal: ReturnType<typeof signal<HexaCharacter | null>>;
  let loadingSignal: ReturnType<typeof signal<boolean>>;
  let errorSignal: ReturnType<typeof signal<string | null>>;

  beforeEach(async () => {
    hexaCharacterSignal = signal<HexaCharacter | null>(null);
    loadingSignal = signal<boolean>(false);
    errorSignal = signal<string | null>(null);
    const vmDetailSignal = computed(() => ({
      hexaCharacter: hexaCharacterSignal(),
      loading: loadingSignal(),
      error: errorSignal(),
    }));

    mockStore = jasmine.createSpyObj<HexaCharacterDetailStore>("HexaCharacterDetailStore", ["loadHexaCharacterById"], {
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
      imports: [HexaCharacterDetailPage],
      providers: [
        provideI18nTesting(),
        { provide: HexaCharacterDetailStore, useValue: mockStore },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        HexaCharacterHealthPoliciesFactory,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HexaCharacterDetailPage);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it("should call loadHexaCharacterById on init with id from route", () => {
    fixture.detectChanges();
    expect(mockStore.loadHexaCharacterById).toHaveBeenCalled();
    const callArgs = mockStore.loadHexaCharacterById.calls.mostRecent().args[0] as unknown as string;
    expect(callArgs).toBe("1");
  });

  it("should call loadHexaCharacterById with different route params", () => {
    const mockSnapshot = {
      params: { id: "5" },
    } as unknown as ActivatedRouteSnapshot;

    mockActivatedRoute.snapshot = mockSnapshot;
    fixture = TestBed.createComponent(HexaCharacterDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(mockStore.loadHexaCharacterById).toHaveBeenCalled();
    const callArgs = mockStore.loadHexaCharacterById.calls.mostRecent().args[0] as unknown as string;
    expect(callArgs).toBe("5");
  });

  it("should display error message when viewModel has error", () => {
    errorSignal.set("Hexa character not found");
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Error: Hexa character not found");
  });

  it("should display loading message when viewModel is loading", () => {
    loadingSignal.set(true);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Loading pet...");
  });

  it("should display hexa character widget when hexa character is available", () => {
    hexaCharacterSignal.set(mockHexaCharacter);
    loadingSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const widget = compiled.querySelector("app-pet-widget");
    expect(widget).toBeTruthy();
  });

  it("should display 'No pet found' when hexa character is null and not loading", () => {
    hexaCharacterSignal.set(null);
    loadingSignal.set(false);
    errorSignal.set(null);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("No pet found");
  });

  it("should update view when viewModel changes", () => {
    hexaCharacterSignal.set(null);
    loadingSignal.set(true);
    errorSignal.set(null);
    fixture.detectChanges();

    let compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Loading pet...");

    loadingSignal.set(false);
    hexaCharacterSignal.set(mockHexaCharacter);
    fixture.detectChanges();

    compiled = fixture.nativeElement as HTMLElement;
    const widget = compiled.querySelector("app-pet-widget");
    expect(widget).toBeTruthy();
  });
});
