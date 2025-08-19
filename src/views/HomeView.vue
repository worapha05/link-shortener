<script setup>
import { defineComponent, ref } from 'vue'
import useClipboard from 'vue-clipboard3'
import { useLinkStore } from '../stores/link'
import Loading from '../components/Loading.vue'

const isChanged = ref(false)
const isCopied = ref(false)
const isErrored = ref(false)
const isShowed = ref(false)
const isLoading = ref(false)
const linkStore = useLinkStore()
const textCopied = ref('')
const { toClipboard } = useClipboard()
const originalLink = ref('')

function showNotification() {
  isShowed.value = true
  setTimeout(() => {
    isShowed.value = false
  }, 3000)
}

const shortenLink = async (originalLink) => {
  try {
    isLoading.value = true
    await linkStore.shortenLink(originalLink)
    isLoading.value = false
    isChanged.value = true
  } catch (error) {
    console.log('error', error)
  }
}

const copyLink = async () => {
  try {
    isLoading.value = true
    await toClipboard(linkStore.shortenedLink)
    isLoading.value = false
    isCopied.value = true
    textCopied.value = 'URL Copied'
    showNotification()
  } catch (e) {
    isCopied.value = false
    isErrored.value = true
    textCopied.value = 'URL Not Copy'
    showNotification()
  }
}
</script>

<template>
  <Loading v-if="isLoading"></Loading>
  <div class="h-screen flex flex-col justify-center items-center gap-4">
    <h1 class="text-6xl font-bold text-amber-950">Short URL</h1>
    <div class="card card-border bg-base-100 max-w-200 shadow-sm m-5">
      <div class="card-body">
        <div v-if="isChanged">
          <h2 class="card-title justify-center text-4xl mb-5 font-bold text-amber-950">
            Your shortened URL
          </h2>
          <div class="card-actions justify-center">
            <div class="join">
              <input
                type="text"
                class="input input-xl join-item h-12"
                :value="linkStore.shortenedLink"
              />
              <button class="btn btn-secondary join-item h-12 text-xl" @click="copyLink">
                Copy Link
              </button>
            </div>
            <div class="toast toast-start" v-if="isCopied && isShowed">
              <div
                :class="[
                  isErrored
                    ? 'alert alert-error alert-outline'
                    : 'alert alert-success alert-outline',
                ]"
              >
                <span>{{ textCopied }}</span>
              </div>
            </div>
          </div>
        </div>
        <div v-else>
          <h2 class="card-title justify-center text-4xl mb-5 font-bold text-amber-950">
            Paste the URL to be shortened
          </h2>
          <div class="card-actions justify-center">
            <div class="join">
              <input
                type="text"
                class="input input-xl join-item h-12"
                placeholder="Enter the link here"
                v-model="originalLink"
              />
              <button
                class="btn btn-neutral join-item h-12 text-xl"
                @click="shortenLink(originalLink)"
              >
                Shorten URL
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
