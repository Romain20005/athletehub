
const BIGINT_MARKER = "__athletehub_bigint__";

/**
 * Converts BigInt values into JSON-compatible objects.
 */
function serialize(value) {
  return JSON.stringify(value, (key, currentValue) => {
    if (typeof currentValue === "bigint") {
      return {
        [BIGINT_MARKER]: currentValue.toString()
      };
    }

    return currentValue;
  });
}

/**
 * Restores BigInt values when reading JSON.
 */
function deserialize(json) {
  return JSON.parse(json, (key, currentValue) => {
    if (
      currentValue !== null &&
      typeof currentValue === "object" &&
      Object.keys(currentValue).length === 1 &&
      typeof currentValue[BIGINT_MARKER] === "string" &&
      /^-?\d+$/.test(currentValue[BIGINT_MARKER])
    ) {
      return BigInt(currentValue[BIGINT_MARKER]);
    }

    return currentValue;
  });
}

/**
 * Saves data in localStorage.
 */
export function saveData(key, value, storage = globalThis.localStorage) {
  if (typeof key !== "string" || key.trim() === "") {
    throw new TypeError("Storage key must be a non-empty string.");
  }

  storage.setItem(key, serialize(value));
}

/**
 * Loads data from localStorage.
 * Returns the fallback when the key does not exist or JSON is invalid.
 */
export function loadData(key, fallback = null, storage = globalThis.localStorage) {
  if (typeof key !== "string" || key.trim() === "") {
    throw new TypeError("Storage key must be a non-empty string.");
  }

  const storedValue = storage.getItem(key);

  if (storedValue === null) {
    return fallback;
  }

  try {
    return deserialize(storedValue);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return fallback;
    }

    throw error;
  }
}

/**
 * Removes data from localStorage.
 */
export function removeData(key, storage = globalThis.localStorage) {
  if (typeof key !== "string" || key.trim() === "") {
    throw new TypeError("Storage key must be a non-empty string.");
  }

  storage.removeItem(key);
}
