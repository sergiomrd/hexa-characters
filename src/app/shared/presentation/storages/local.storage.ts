import { Injectable } from "@angular/core";


/**
 * This can be a port and adapter to use a different storage like indexedDB, etc.
 * Is in the presentation layer because it is a UI concern only for now.
 */
@Injectable()
export class LocalStorage {
  private readonly localStorage = window.localStorage;

  save<T>(key: string, value: T): void { 
    this.localStorage.setItem(key, JSON.stringify(value));
  }

  load<T>(key: string): T | null {
    const value = this.localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  }

  remove(key: string): void {
    this.localStorage.removeItem(key);
  }

  clear(): void {
    this.localStorage.clear();
  }
}