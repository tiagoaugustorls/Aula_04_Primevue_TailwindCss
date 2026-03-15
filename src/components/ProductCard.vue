<template>
  <Card class="shadow-lg rounded-2xl overflow-hidden h-full">
    <template #header>
      <img
        v-if="product.image"
        :src="product.image"
        :alt="product.name"
        class="w-full h-48 object-cover"
      />
      <div
        v-else
        class="w-full h-48 flex items-center justify-center bg-surface-100 text-surface-500"
      >
        Sem imagem
      </div>
    </template>

    <template #title>
      <span class="text-lg font-semibold">{{ product.name }}</span>
    </template>

    <template #subtitle>
      <span class="text-sm text-surface-500">
        {{ product.category.title }}
      </span>
    </template>

    <template #content>
      <div class="flex items-center justify-between mt-2">
        <span class="text-xl font-bold text-primary">
          R$ {{ product.price.toFixed(2) }}
        </span>
      </div>
    </template>

    <template #footer>
      <Button
        label="Adicionar"
        icon="pi pi-shopping-cart"
        class="w-full"
        @click="$emit('add-to-cart', product)"
      />
    </template>
  </Card>
</template>

<script lang="ts">
import { defineComponent, type PropType } from "vue";
import Card from "primevue/card";
import Button from "primevue/button";
import { Product } from "../models/Product";

export default defineComponent({
  name: "ProductCard",
  components: {
    Card,
    Button
  },
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true
    }
  },
  emits: ["add-to-cart"]
});
</script>