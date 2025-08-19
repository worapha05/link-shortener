import { defineStore } from 'pinia'
import axios from 'axios'

export const useLinkStore = defineStore('links', {
  state: () => ({
    shortenedLink: '',
  }),
  actions: {
    async shortenLink(originalLink) {
      try {
        const response = await axios.post(
          'https://api-ssl.bitly.com/v4/shorten',
          {
            long_url: originalLink,
          },
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_APP_API_TOKEN}`,
            },
          },
        )
        this.shortenedLink = response.data.link
      } catch (error) {
        console.log('error', error)
      }
    },
  },
})
