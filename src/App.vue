<template>
  <div class="min-h-screen bg-surface-50 text-surface-900 dark:bg-surface-950 dark:text-surface-0">
    <ConfirmDialog />

    <div class="mx-auto max-w-7xl px-4 py-8">
      <div class="mb-8 flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold">E-commerce</h1>
          <p class="text-surface-500">Vue + PrimeVue + Tailwind</p>
        </div>

        <Button
          :label="isDark ? 'Modo Claro' : 'Modo Escuro'"
          :icon="isDark ? 'pi pi-sun' : 'pi pi-moon'"
          severity="secondary"
          @click="toggleDarkMode"
        />
      </div>

      <div class="grid grid-cols-1 gap-8 xl:grid-cols-3">
        <section class="xl:col-span-2">
          <h2 class="mb-4 text-2xl font-semibold">Produtos</h2>

          <div class="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
            <ProductCard
              v-for="product in products"
              :key="product.id"
              :product="product"
              @add-to-cart="addToCart"
            />
          </div>
        </section>

        <aside>
          <Card class="rounded-xl shadow-lg">
            <template #title>
              Carrinho ({{ totalItems }} itens)
            </template>

            <template #content>
              <div class="mb-4 grid grid-cols-2 gap-4">
                <div class="rounded-lg bg-surface-100 p-4 dark:bg-surface-800">
                  <p class="text-sm text-surface-500">Total itens</p>
                  <p class="text-xl font-bold">{{ totalItems }}</p>
                </div>

                <div class="rounded-lg bg-surface-100 p-4 dark:bg-surface-800">
                  <p class="text-sm text-surface-500">Preco final</p>
                  <p class="text-primary text-xl font-bold">
                    R$ {{ finalPrice }}
                  </p>
                </div>
              </div>

              <DataView :value="cart.items">
                <template #list="slotProps">
                  <div
                    v-for="item in slotProps.items"
                    :key="item.product.id"
                    class="mb-3 flex gap-3 rounded-lg border p-3"
                  >
                    <img
                      :src="item.product.image"
                      :alt="item.product.name"
                      class="h-20 w-20 rounded object-cover"
                    />

                    <div class="flex-1">
                      <p class="font-semibold">
                        {{ item.product.name }}
                      </p>

                      <p class="text-sm text-surface-500">
                        {{ item.product.category.title }}
                      </p>

                      <div class="mt-2 max-w-35">
                        <InputNumber
                          :model-value="item.quantity"
                          showButtons
                          buttonLayout="horizontal"
                          :min="0"
                          class="w-full"
                          inputClass="w-full text-center"
                          decrementButtonClass="w-10"
                          incrementButtonClass="w-10"
                          @update:model-value="onQuantityChange(item.product.id, $event)"
                        >
                          <template #incrementbuttonicon>
                            <span class="pi pi-plus"></span>
                          </template>

                          <template #decrementbuttonicon>
                            <span class="pi pi-minus"></span>
                          </template>
                        </InputNumber>
                      </div>

                      <p class="mt-2 font-bold">
                        R$ {{ (item.product.price * item.quantity).toFixed(2) }}
                      </p>
                    </div>
                  </div>
                </template>

                <template #empty>
                  <Card class="border border-dashed border-surface-300 shadow-none dark:border-surface-700">
                    <template #content>
                      <div class="py-6 text-center">
                        <p class="text-lg font-semibold">Seu carrinho esta vazio</p>
                        <p class="mt-2 text-sm text-surface-500">
                          Adicione produtos para visualizar quantidades e subtotal aqui.
                        </p>
                      </div>
                    </template>
                  </Card>
                </template>
              </DataView>

              <Button
                label="Limpar carrinho"
                icon="pi pi-trash"
                severity="danger"
                class="mt-4 w-full"
                @click="confirmClearCart"
              />
            </template>
          </Card>
        </aside>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import Button from "primevue/button";
import Card from "primevue/card";
import ConfirmDialog from "primevue/confirmdialog";
import DataView from "primevue/dataview";
import InputNumber from "primevue/inputnumber";

import ProductCard from "./components/ProductCard.vue";

import { Cart } from "./models/Cart";
import { Category } from "./models/Category";
import { Product } from "./models/Product";

export default defineComponent({
  name: "App",

  components: {
    ProductCard,
    Card,
    Button,
    DataView,
    InputNumber,
    ConfirmDialog
  },

  data() {
    const electronics = new Category(1, "Eletronicos");
    const books = new Category(2, "Livros");
    const accessories = new Category(3, "Acessorios");

    return {
      products: [
        new Product(
          1,
          "Notebook",
          3500,
          electronics,
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
        ),
        new Product(
          2,
          "Mouse Gamer",
          150,
          accessories,
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46"
        ),
        new Product(
          3,
          "Teclado Mecanico",
          280,
          accessories,
          "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
        ),
        new Product(
          4,
          "Livro Vue.js",
          90,
          books,
          "https://images.unsplash.com/photo-1512820790803-83ca734da794"
        )
      ],
      cart: new Cart(),
      isDark: false
    };
  },

  computed: {
    totalItems(): number {
      return this.cart.getTotalItems();
    },

    finalPrice(): string {
      return this.cart.getFinalPrice().toFixed(2);
    }
  },

  created() {
    const saved = localStorage.getItem("theme");

    this.isDark = saved === "dark";
    this.applyTheme();
  },

  methods: {
    applyTheme() {
      if (this.isDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    },

    toggleDarkMode() {
      this.isDark = !this.isDark;

      localStorage.setItem("theme", this.isDark ? "dark" : "light");
      this.applyTheme();
    },

    addToCart(product: Product) {
      this.cart.addItem(product);
    },

    onQuantityChange(productId: number, value: number | null) {
      this.cart.updateQuantity(productId, value ?? 0);
    },

    confirmClearCart() {
      this.$confirm.require({
        message: "Deseja remover todos os itens do carrinho?",
        header: "Limpar Carrinho",
        icon: "pi pi-exclamation-triangle",
        acceptLabel: "Sim",
        rejectLabel: "Nao",
        accept: () => {
          this.cart.clear();
        }
      });
    }
  }
});
</script>
