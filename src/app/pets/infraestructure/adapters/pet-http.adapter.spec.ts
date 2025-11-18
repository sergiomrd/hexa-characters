import { HttpClientTestingModule, HttpTestingController } from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { PageResult } from "../../application/interfaces/pets-filters.interface";
import { createMockPagination, createMockSort } from "../../application/testing/mocks/pagination.mock";
import { Pet } from "../../domain/entity/pet/pet.entity";
import { PetSortStats } from "../../shared/application/interfaces/pet-sort.interface";
import { createMockPetDto, mockPetDto, mockPetDto2 } from "../testing/mocks/pet-dto.mock";
import { PetHttpAdapter } from "./pet-http.adapter";

describe("PetHttpAdapter", () => {
  let adapter: PetHttpAdapter;
  let httpMock: HttpTestingController;
  const baseUrl = "https://my-json-server.typicode.com/Feverup/fever_pets_data";

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PetHttpAdapter],
    });

    adapter = TestBed.inject(PetHttpAdapter);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it("should be created", () => {
    expect(adapter).toBeTruthy();
  });

  describe("listPets", () => {
    it("should call the correct URL with pagination and sort parameters", (done) => {
      const pagination = createMockPagination();
      const sort = createMockSort();
      const mockDtos = [mockPetDto];

      adapter.listPets(pagination, sort).subscribe({
        next: () => {
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(
        `${baseUrl}/pets?_page=${pagination.page}&_per_page=${pagination.size}&_sort=${sort.by}`
      );
      expect(req.request.method).toBe("GET");
      req.flush(mockDtos);
    });

    it("should call the correct URL with null sort when sort is null", (done) => {
      const pagination = createMockPagination();
      const mockDtos = [mockPetDto];

      adapter.listPets(pagination, null).subscribe({
        next: () => {
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(
        `${baseUrl}/pets?_page=${pagination.page}&_per_page=${pagination.size}&_sort=null`
      );
      expect(req.request.method).toBe("GET");
      req.flush(mockDtos);
    });

    it("should return a PageResult with mapped pets", (done) => {
      const pagination = createMockPagination();
      const sort = createMockSort();
      const mockDtos = [mockPetDto, mockPetDto2];

      adapter.listPets(pagination, sort).subscribe({
        next: (result: PageResult<Pet>) => {
          expect(result.items.length).toBe(2);
          expect(result.total).toBe(2);
          expect(result.items[0].id).toBe(mockPetDto.id);
          expect(result.items[0].name).toBe(mockPetDto.name);
          expect(result.items[1].id).toBe(mockPetDto2.id);
          expect(result.items[1].name).toBe(mockPetDto2.name);
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(
        `${baseUrl}/pets?_page=${pagination.page}&_per_page=${pagination.size}&_sort=${sort.by}`
      );
      req.flush(mockDtos);
    });

    it("should handle different pagination parameters", (done) => {
      const pagination = createMockPagination({ page: 2, size: 20 });
      const sort = createMockSort();
      const mockDtos = [mockPetDto];

      adapter.listPets(pagination, sort).subscribe({
        next: (result: PageResult<Pet>) => {
          expect(result.items.length).toBe(1);
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(
        `${baseUrl}/pets?_page=${pagination.page}&_per_page=${pagination.size}&_sort=${sort.by}`
      );
      req.flush(mockDtos);
    });

    it("should handle different sort options", (done) => {
      const pagination = createMockPagination();
      const sort = createMockSort({ by: PetSortStats.WEIGHT });
      const mockDtos = [mockPetDto];

      adapter.listPets(pagination, sort).subscribe({
        next: (result: PageResult<Pet>) => {
          expect(result.items.length).toBe(1);
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(
        `${baseUrl}/pets?_page=${pagination.page}&_per_page=${pagination.size}&_sort=${sort.by}`
      );
      expect(req.request.method).toBe("GET");
      expect(req.request.url).toContain(`_sort=${PetSortStats.WEIGHT}`);
      req.flush(mockDtos);
    });

    it("should handle empty results", (done) => {
      const pagination = createMockPagination();
      const sort = createMockSort();
      const mockDtos: typeof mockPetDto[] = [];

      adapter.listPets(pagination, sort).subscribe({
        next: (result: PageResult<Pet>) => {
          expect(result.items.length).toBe(0);
          expect(result.total).toBe(0);
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(
        `${baseUrl}/pets?_page=${pagination.page}&_per_page=${pagination.size}&_sort=${sort.by}`
      );
      req.flush(mockDtos);
    });

    it("should propagate HTTP errors", (done) => {
      const pagination = createMockPagination();
      const sort = createMockSort();
      const errorMessage = "Server error";

      adapter.listPets(pagination, sort).subscribe({
        next: () => done.fail("Should have thrown an error"),
        error: (err: Error) => {
          expect(err).toBeTruthy();
          done();
        },
      });

      const req = httpMock.expectOne(
        `${baseUrl}/pets?_page=${pagination.page}&_per_page=${pagination.size}&_sort=${sort.by}`
      );
      req.flush(errorMessage, { status: 500, statusText: "Internal Server Error" });
    });
  });

  describe("getPetById", () => {
    it("should call the correct URL with the pet id", (done) => {
      const petId = 1;

      adapter.getPetById(petId).subscribe({
        next: () => {
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(`${baseUrl}/pets/${petId}`);
      expect(req.request.method).toBe("GET");
      req.flush(mockPetDto);
    });

    it("should return a mapped pet", (done) => {
      const petId = 1;

      adapter.getPetById(petId).subscribe({
        next: (result: Pet) => {
          expect(result.id).toBe(mockPetDto.id);
          expect(result.name).toBe(mockPetDto.name);
          expect(result.weight).toBe(mockPetDto.weight);
          expect(result.height).toBe(mockPetDto.height);
          expect(result.length).toBe(mockPetDto.length);
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(`${baseUrl}/pets/${petId}`);
      req.flush(mockPetDto);
    });

    it("should handle different pet ids", (done) => {
      const petId = 2;

      adapter.getPetById(petId).subscribe({
        next: (result: Pet) => {
          expect(result.id).toBe(mockPetDto2.id);
          expect(result.name).toBe(mockPetDto2.name);
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(`${baseUrl}/pets/${petId}`);
      req.flush(mockPetDto2);
    });

    it("should handle cat pets with number_of_lives", (done) => {
      const petId = 2;
      const catDto = createMockPetDto({ id: 2, kind: "cat", number_of_lives: 7 });

      adapter.getPetById(petId).subscribe({
        next: (result: Pet) => {
          expect(result.id).toBe(catDto.id);
          expect(result.kind()).toBe("cat");
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(`${baseUrl}/pets/${petId}`);
      req.flush(catDto);
    });

    it("should propagate HTTP errors", (done) => {
      const petId = 999;

      adapter.getPetById(petId).subscribe({
        next: () => done.fail("Should have thrown an error"),
        error: (err: Error) => {
          expect(err).toBeTruthy();
          done();
        },
      });

      const req = httpMock.expectOne(`${baseUrl}/pets/${petId}`);
      req.flush("Not found", { status: 404, statusText: "Not Found" });
    });

    it("should handle zero as id", (done) => {
      const petId = 0;
      const petDto = createMockPetDto({ id: 0 });

      adapter.getPetById(petId).subscribe({
        next: (result: Pet) => {
          expect(result.id).toBe(0);
          done();
        },
        error: done.fail,
      });

      const req = httpMock.expectOne(`${baseUrl}/pets/${petId}`);
      req.flush(petDto);
    });
  });
});

