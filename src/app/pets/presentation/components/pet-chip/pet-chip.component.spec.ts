import { ComponentFixture, TestBed } from "@angular/core/testing";
import { PetChipComponent } from "./pet-chip.component";
import { PetSortStats } from "../../../shared/application/interfaces/pet-sort.interface";

describe("PetChipComponent", () => {
  let component: PetChipComponent;
  let fixture: ComponentFixture<PetChipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetChipComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PetChipComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    fixture.componentRef.setInput("label", "Test Label");
    fixture.componentRef.setInput("value", PetSortStats.NAME);
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it("should display the label", () => {
    const label = "Weight";
    fixture.componentRef.setInput("label", label);
    fixture.componentRef.setInput("value", PetSortStats.WEIGHT);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const labelElement = compiled.querySelector("p");
    expect(labelElement?.textContent?.trim()).toBe(label);
  });

  it("should apply selected class when selected is true", () => {
    fixture.componentRef.setInput("label", "Test");
    fixture.componentRef.setInput("value", PetSortStats.NAME);
    fixture.componentRef.setInput("selected", true);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const chipElement = compiled.querySelector("p");
    expect(chipElement?.classList.contains("bg-gray-900")).toBe(true);
  });

  it("should not apply selected class when selected is false", () => {
    fixture.componentRef.setInput("label", "Test");
    fixture.componentRef.setInput("value", PetSortStats.NAME);
    fixture.componentRef.setInput("selected", false);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const chipElement = compiled.querySelector("p");
    expect(chipElement?.classList.contains("bg-gray-900")).toBe(false);
  });

  it("should default selected to false when not provided", () => {
    fixture.componentRef.setInput("label", "Test");
    fixture.componentRef.setInput("value", PetSortStats.NAME);
    fixture.detectChanges();

    expect(component.selected()).toBe(false);
  });

  it("should emit toggled event with value when toggleSelected is called", () => {
    const value = PetSortStats.HEIGHT;
    fixture.componentRef.setInput("label", "Height");
    fixture.componentRef.setInput("value", value);
    fixture.detectChanges();

    spyOn(component.toggled, "emit");
    component.toggleSelected();
    expect(component.toggled.emit).toHaveBeenCalledWith(value);
  });

  it("should emit toggled event when chip is clicked", () => {
    const value = PetSortStats.LENGTH;
    fixture.componentRef.setInput("label", "Length");
    fixture.componentRef.setInput("value", value);
    fixture.detectChanges();

    spyOn(component.toggled, "emit");
    const compiled = fixture.nativeElement as HTMLElement;
    const chipElement = compiled.querySelector("p");
    chipElement?.click();
    expect(component.toggled.emit).toHaveBeenCalledWith(value);
  });

  it("should handle different PetSortStats values", () => {
    const testCases = [
      PetSortStats.NAME,
      PetSortStats.WEIGHT,
      PetSortStats.HEIGHT,
      PetSortStats.LENGTH,
      PetSortStats.KIND,
    ];

    testCases.forEach((value) => {
      const testFixture = TestBed.createComponent(PetChipComponent);
      const testComponent = testFixture.componentInstance;
      testFixture.componentRef.setInput("label", value);
      testFixture.componentRef.setInput("value", value);
      testFixture.detectChanges();

      expect(testComponent.value()).toBe(value);
      spyOn(testComponent.toggled, "emit");
      testComponent.toggleSelected();
      expect(testComponent.toggled.emit).toHaveBeenCalledWith(value);
    });
  });

  it("should update label when input changes", () => {
    fixture.componentRef.setInput("label", "Initial Label");
    fixture.componentRef.setInput("value", PetSortStats.NAME);
    fixture.detectChanges();

    let compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent?.trim()).toBe("Initial Label");

    fixture.componentRef.setInput("label", "Updated Label");
    fixture.detectChanges();

    compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent?.trim()).toBe("Updated Label");
  });

  it("should update selected state when input changes", () => {
    fixture.componentRef.setInput("label", "Test");
    fixture.componentRef.setInput("value", PetSortStats.NAME);
    fixture.componentRef.setInput("selected", false);
    fixture.detectChanges();

    expect(component.selected()).toBe(false);
    const compiled = fixture.nativeElement as HTMLElement;
    const chipElement = compiled.querySelector("p");
    expect(chipElement?.classList.contains("bg-gray-900")).toBe(false);

    fixture.componentRef.setInput("selected", true);
    fixture.detectChanges();

    expect(component.selected()).toBe(true);
    expect(chipElement?.classList.contains("bg-gray-900")).toBe(true);
  });

  it("should have correct accessibility attributes", () => {
    fixture.componentRef.setInput("label", "Test");
    fixture.componentRef.setInput("value", PetSortStats.NAME);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const chipElement = compiled.querySelector("p");
    expect(chipElement?.getAttribute("role")).toBe("button");
    expect(chipElement?.getAttribute("tabindex")).toBe("0");
  });
});
