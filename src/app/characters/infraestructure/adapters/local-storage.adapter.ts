import { Injectable } from "@angular/core";
import { StoragePort } from "../../domain/ports/storage.port";

/**
 * Adapter for localStorage operations
 * Implements StoragePort to provide storage functionality
 */
@Injectable()
export class LocalStorageAdapter implements StoragePort {
  private readonly storage = window.localStorage;

  save<T>(key: string, value: T): void {
    try {
      this.storage.setItem(key, JSON.stringify(value));
    } catch (error) {
      throw new Error(`Failed to save value for key "${key}": ${error}`);
    }
  }

  load<T>(key: string): T | null {
    try {
      const value = this.storage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      throw new Error(`Failed to load value for key "${key}": ${error}`);
    }
  }

  remove(key: string): void {
    try {
      this.storage.removeItem(key);
    } catch (error) {
      throw new Error(`Failed to remove value for key "${key}": ${error}`);
    }
  }

  clear(): void {
    try {
      this.storage.clear();
    } catch (error) {
      throw new Error(`Failed to clear storage: ${error}`);
    }
  }
}

