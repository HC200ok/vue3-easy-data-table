import {
  ref, Ref, computed, ComputedRef,
} from 'vue';
import type { ServerOptions } from '../types/main';

export default function usePagination(
  currentPage: Ref<number>,
  isServerSideMode: ComputedRef<boolean>,
  loading: Ref<boolean>,
  totalItemsLength: Ref<number>,
  rowsPerPage: Ref<number>,
  serverOptions: Ref<ServerOptions | null>,
  updateServerOptionsPage: (page: number) => void,
) {
  const currentPaginationNumber = ref(serverOptions.value ? serverOptions.value.page : currentPage.value);
  const maxPaginationNumber = computed((): number => Math.ceil(totalItemsLength.value / rowsPerPage.value));
  // eslint-disable-next-line max-len
  const isLastPage = computed((): boolean => maxPaginationNumber.value === 0 || (currentPaginationNumber.value === maxPaginationNumber.value));
  const isFirstPage = computed((): boolean => currentPaginationNumber.value === 1);

  const nextPage = () => {
    if (totalItemsLength.value === 0) return;
    if (isLastPage.value) return;
    if (loading.value) return;
    if (isServerSideMode.value) {
      const nextPaginationNumber = currentPaginationNumber.value + 1;
      updateServerOptionsPage(nextPaginationNumber);
    } else {
      currentPaginationNumber.value += 1;
    }
  };

  const prevPage = () => {
    if (totalItemsLength.value === 0) return;
    if (isFirstPage.value) return;
    if (loading.value) return;
    if (isServerSideMode.value) {
      const prevPaginationNumber = currentPaginationNumber.value - 1;
      updateServerOptionsPage(prevPaginationNumber);
    } else {
      currentPaginationNumber.value -= 1;
    }
  };

  const updatePage = (page: number) => {
    if (loading.value) return;
    if (!Number.isFinite(page)) return;
    const targetPage = Math.min(Math.max(1, Math.trunc(page)), Math.max(1, maxPaginationNumber.value));
    if (isServerSideMode.value) {
      updateServerOptionsPage(targetPage);
    } else {
      currentPaginationNumber.value = targetPage;
    }
  };

  const updateCurrentPaginationNumber = (page: number) => {
    currentPaginationNumber.value = page;
  };

  return {
    currentPaginationNumber,
    maxPaginationNumber,
    isLastPage,
    isFirstPage,
    nextPage,
    prevPage,
    updatePage,
    updateCurrentPaginationNumber,
  };
}
