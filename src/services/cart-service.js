import api from "@/lib/api";

// Obtener productos del carrito
export async function fetchCart(cartToken) {
  try {
    const res = await api.get(`/cart/${cartToken}`);
    const data = res.data;

    console.log("Respuesta del backend:", data);

    // Aseguramos que sea un array
    return Array.isArray(data) ? data : data.items || [];
  } catch (error) {
    console.error("fetchCart error:", error);
    return [];
  }
}

// Agregar producto al carrito
export async function addItemToCart(cartToken, productId, quantity = 1) {
  try {
    console.log("addItemToCart payload:", { cartToken, productId, quantity });

    const res = await api.post("/cart/add", {
      cartToken,
      productId,
      quantity,
    });

    return res.data;
  } catch (error) {
    console.error("addItemToCart error:", error);
  }
}

// Actualizar cantidad de un producto en el carrito
export async function updateCartItem(cartToken, productId, quantity) {
  try {
    const res = await api.put("/cart/update", {
      cartToken,
      productId,
      quantity,
    });

    return res.data;
  } catch (error) {
    console.error("updateCartItem error:", error);
  }
}

// Eliminar un producto del carrito
export async function removeItemFromCart(cartToken, productId) {
  try {
    const res = await api.delete("/cart/remove", {
      data: { cartToken, productId },
    });

    return res.data;
  } catch (error) {
    console.error("removeItemFromCart error:", error);
  }
}

// Vaciar todo el carrito
export async function clearCartBackend(cartToken) {
  try {
    const res = await api.delete(`/cart/clear/${cartToken}`);
    return res.data;
  } catch (error) {
    console.error("clearCartBackend error:", error);
  }
}
