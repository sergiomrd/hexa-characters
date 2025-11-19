import { ComponentFixture, TestBed } from "@angular/core/testing";
import { HexaCharacterTraitComponent } from "./hexa-character-trait.component";

describe("HexaCharacterTraitComponent", () => {
  let component: HexaCharacterTraitComponent;
  let fixture: ComponentFixture<HexaCharacterTraitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HexaCharacterTraitComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HexaCharacterTraitComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    fixture.componentRef.setInput("name", "Weight");
    fixture.componentRef.setInput("value", "10 kg");
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it("should display name and value", () => {
    fixture.componentRef.setInput("name", "Height");
    fixture.componentRef.setInput("value", "20 cm");
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Height");
    expect(compiled.textContent).toContain("20 cm");
  });

  it("should apply default color class when color is not provided", () => {
    fixture.componentRef.setInput("name", "Test");
    fixture.componentRef.setInput("value", "Value");
    fixture.detectChanges();

    expect(component.colorClass()).toBe("text-gray-200");
  });

  it("should apply color class when color is provided", () => {
    fixture.componentRef.setInput("name", "Test");
    fixture.componentRef.setInput("value", "Value");
    fixture.componentRef.setInput("color", "red");
    fixture.detectChanges();

    expect(component.colorClass()).toBe("text-red-200");
  });

  it("should apply different color classes", () => {
    const colors = ["red", "yellow", "green", "blue"];

    colors.forEach((color) => {
      fixture.componentRef.setInput("name", "Test");
      fixture.componentRef.setInput("value", "Value");
      fixture.componentRef.setInput("color", color);
      fixture.detectChanges();

      expect(component.colorClass()).toBe(`text-${color}-200`);
    });
  });

  it("should default size to 'sm' when not provided", () => {
    fixture.componentRef.setInput("name", "Test");
    fixture.componentRef.setInput("value", "Value");
    fixture.detectChanges();

    expect(component.size()).toBe("sm");
    expect(component.sizeClass()).toBe("text-sm");
  });

  it("should apply 'sm' size class when size is 'sm'", () => {
    fixture.componentRef.setInput("name", "Test");
    fixture.componentRef.setInput("value", "Value");
    fixture.componentRef.setInput("size", "sm");
    fixture.detectChanges();

    expect(component.sizeClass()).toBe("text-sm");
  });

  it("should apply 'md' size class when size is 'md'", () => {
    fixture.componentRef.setInput("name", "Test");
    fixture.componentRef.setInput("value", "Value");
    fixture.componentRef.setInput("size", "md");
    fixture.detectChanges();

    expect(component.sizeClass()).toBe("text-md");
  });

  it("should apply 'lg' size class when size is 'lg'", () => {
    fixture.componentRef.setInput("name", "Test");
    fixture.componentRef.setInput("value", "Value");
    fixture.componentRef.setInput("size", "lg");
    fixture.detectChanges();

    expect(component.sizeClass()).toBe("text-lg");
  });

  it("should update name and value when inputs change", () => {
    fixture.componentRef.setInput("name", "Initial Name");
    fixture.componentRef.setInput("value", "Initial Value");
    fixture.detectChanges();

    let compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Initial Name");
    expect(compiled.textContent).toContain("Initial Value");

    fixture.componentRef.setInput("name", "Updated Name");
    fixture.componentRef.setInput("value", "Updated Value");
    fixture.detectChanges();

    compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("Updated Name");
    expect(compiled.textContent).toContain("Updated Value");
  });

  it("should update color class when color input changes", () => {
    fixture.componentRef.setInput("name", "Test");
    fixture.componentRef.setInput("value", "Value");
    fixture.componentRef.setInput("color", "red");
    fixture.detectChanges();

    expect(component.colorClass()).toBe("text-red-200");

    fixture.componentRef.setInput("color", "green");
    fixture.detectChanges();

    expect(component.colorClass()).toBe("text-green-200");
  });

  it("should update size class when size input changes", () => {
    fixture.componentRef.setInput("name", "Test");
    fixture.componentRef.setInput("value", "Value");
    fixture.componentRef.setInput("size", "sm");
    fixture.detectChanges();

    expect(component.sizeClass()).toBe("text-sm");

    fixture.componentRef.setInput("size", "lg");
    fixture.detectChanges();

    expect(component.sizeClass()).toBe("text-lg");
  });
});
