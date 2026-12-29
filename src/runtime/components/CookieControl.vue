<template>
  <aside class="cookieControl">
    <transition :name="`cookieControl__Bar--${moduleOptions.barPosition}`">
      <div
        v-if="!(isMounted && isConsentGiven) && !moduleOptions.isModalForced"
        :class="`cookieControl__Bar cookieControl__Bar--${moduleOptions.barPosition}`"
      >
        <div class="cookieControl__BarContainer">
          <div>
            <slot name="bar">
              <h2 v-text="localeStrings?.bannerTitle" />
              <p v-text="localeStrings?.bannerDescription" />
            </slot>
          </div>
          <ul class="cookieControl__BarButtons">
            <li>
              <button
                type="button"
                @click="acceptAll()"
                v-text="localeStrings?.accept"
              />
            </li>
            <li v-if="moduleOptions.isAcceptNecessaryButtonEnabled">
              <button
                type="button"
                @click="acceptNecessary()"
                v-text="localeStrings?.acceptNecessary"
              />
            </li>
            <li>
              <button
                type="button"
                aria-haspopup="dialog"
                :aria-controls="id"
                @click="isModalActive = true"
                v-text="localeStrings?.manageCookies"
              />
            </li>
          </ul>
        </div>
      </div>
    </transition>
    <button
      v-if="moduleOptions.isControlButtonEnabled && isMounted && isConsentGiven"
      :aria-label="localeStrings?.buttonCookies"
      aria-haspopup="dialog"
      :aria-controls="id"
      :class="[
        'cookieControl__ControlButton',
        `cookieControl__ControlButton--${moduleOptions.controlButtonPosition}`,
      ]"
      data-testid="nuxt-cookie-control-control-button"
      type="button"
      @click="isModalActive = true"
    >
      <slot name="controlButton">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
          <path
            fill="currentColor"
            d="M510.52 255.82c-69.97-.85-126.47-57.69-126.47-127.86-70.17 0-127-56.49-127.86-126.45-27.26-4.14-55.13.3-79.72 12.82l-69.13 35.22a132.221 132.221 0 00-57.79 57.81l-35.1 68.88a132.645 132.645 0 00-12.82 80.95l12.08 76.27a132.521 132.521 0 0037.16 72.96l54.77 54.76a132.036 132.036 0 0072.71 37.06l76.71 12.15c27.51 4.36 55.7-.11 80.53-12.76l69.13-35.21a132.273 132.273 0 0057.79-57.81l35.1-68.88c12.56-24.64 17.01-52.58 12.91-79.91zM176 368c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32zm32-160c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32zm160 128c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32z"
          />
        </svg>
      </slot>
    </button>
    <dialog
      :id="id"
      ref="dialog"
      :aria-label="localeStrings?.modalTitle"
      @close="isModalActive = false"
    >
      <transition name="cookieControl__Modal">
        <div
          v-if="isModalActive"
          class="cookieControl__Modal"
          @click.self="onModalClick"
        >
          <p
            v-if="isSaved"
            class="cookieControl__ModalUnsaved"
            v-text="localeStrings?.settingsUnsaved"
          />
          <div class="cookieControl__ModalContent">
            <div class="cookieControl__ModalContentInner">
              <button
                v-if="!moduleOptions.isModalForced"
                class="cookieControl__ModalClose"
                type="button"
                autofocus
                @click="isModalActive = false"
                v-text="localeStrings?.close"
              />
              <slot name="modal" />
              <template v-for="cookieType in CookieType" :key="cookieType">
                <template v-if="moduleOptions.cookies[cookieType].length">
                  <h2
                    v-text="
                      localeStrings &&
                      (cookieType === CookieType.NECESSARY
                        ? localeStrings.cookiesNecessary
                        : localeStrings.cookiesOptional)
                    "
                  />
                  <ul>
                    <li
                      v-for="cookie in moduleOptions.cookies[cookieType]"
                      :key="cookie.id"
                    >
                      <slot name="cookie" v-bind="{ cookie }">
                        <div class="cookieControl__ModalInputWrapper">
                          <input
                            v-if="
                              cookieType === CookieType.NECESSARY &&
                              cookie.name !== 'functional'
                            "
                            :id="resolveTranslatable(cookie.name, locale)"
                            type="checkbox"
                            disabled
                            checked
                          />
                          <input
                            v-else
                            :id="resolveTranslatable(cookie.name, locale)"
                            type="checkbox"
                            :checked="
                              getCookieIds(localCookiesEnabled).includes(
                                cookie.id,
                              )
                            "
                            @change="toggleCookie(cookie)"
                          />
                          <button type="button" @click="toggleButton($event)">
                            {{ getName(cookie.name) }}
                          </button>
                          <label
                            class="cookieControl__ModalCookieName"
                            :for="resolveTranslatable(cookie.name, locale)"
                            tabindex="0"
                            @keydown="toggleLabel($event)"
                          >
                            {{ getName(cookie.name) }}
                            <span v-if="cookie.description">
                              {{ getDescription(cookie.description) }}
                            </span>
                            <span
                              v-if="
                                moduleOptions.isCookieIdVisible &&
                                cookie.targetCookieIds
                              "
                            >
                              <br />
                              {{
                                'IDs: ' +
                                cookie.targetCookieIds
                                  .map((id) => `"${id}"`)
                                  .join(', ')
                              }}
                            </span>
                            <template
                              v-if="Object.entries(cookie.links || {}).length"
                            >
                              <span
                                v-for="entry in Object.entries(
                                  cookie.links || {},
                                )"
                                :key="entry[0]"
                              >
                                <br />
                                <NuxtLink
                                  :to="entry[0]"
                                  @click="
                                    !entry[0].toLowerCase().startsWith('http')
                                      ? (isModalActive = false)
                                      : null
                                  "
                                >
                                  {{
                                    (entry[1]
                                      ? resolveTranslatable(
                                          entry[1],
                                          locale,
                                          true,
                                        )
                                      : undefined) || entry[0]
                                  }}
                                </NuxtLink>
                              </span>
                            </template>
                          </label>
                        </div>
                      </slot>
                    </li>
                  </ul>
                </template>
              </template>
              <ul class="cookieControl__ModalButtons">
                <li>
                  <button
                    type="button"
                    @click="
                      () => {
                        acceptPartial()
                        isModalActive = false
                      }
                    "
                    v-text="localeStrings?.save"
                  />
                </li>
                <li>
                  <button
                    type="button"
                    @click="
                      () => {
                        acceptAll()
                        isModalActive = false
                      }
                    "
                    v-text="localeStrings?.acceptAll"
                  />
                </li>
                <li v-if="!moduleOptions.isModalForced">
                  <button
                    type="button"
                    @click="
                      () => {
                        moduleOptions.declineAllAcceptsNecessary
                          ? acceptNecessary()
                          : acceptNone()
                        isModalActive = false
                      }
                    "
                    v-text="localeStrings?.declineAll"
                  />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </transition>
    </dialog>
  </aside>
</template>

<script setup lang="ts">
import {
  ref,
  computed,
  onBeforeMount,
  onMounted,
  watch,
  useTemplateRef,
  useId,
} from 'vue'

import {
  COOKIE_ID_SEPARATOR,
  HTML_ATTRIBUTE_CONSENT,
} from '#cookie-control/constants'
import {
  getAllCookieIdsString,
  getCookieIds,
  removeCookie,
  resolveTranslatable,
} from '#cookie-control/methods'
import setCssVariables from '#cookie-control/set-vars'
import { CookieType } from '#cookie-control/types'
import type { Cookie, Locale, Translatable } from '#cookie-control/types'
import { useCookieControl, useCookie, useNuxtApp } from '#imports'

const { locale = 'en' } = defineProps<{
  locale?: Locale
}>()

const {
  cookiesEnabled,
  cookiesEnabledIds,
  isConsentGiven,
  isModalActive,
  moduleOptions,
} = useCookieControl()
const nuxtApp = useNuxtApp()
const id = useId()
// data
const expires = () => new Date(Date.now() + moduleOptions.cookieExpiryOffsetMs)
const preselectedCookies = moduleOptions.cookies[CookieType.OPTIONAL].filter(
  (cookie) => cookie.isPreselected,
)
const localCookiesEnabled = ref([
  ...(cookiesEnabled.value ||
    (isConsentGiven.value === undefined ? preselectedCookies : [])),
])
const allCookieIdsString = getAllCookieIdsString(moduleOptions)
// consent is only read after mount so that hydration matches server markup that was rendered for any visitor
const isMounted = ref(false)
const cookieIsConsentGiven = useCookie(moduleOptions.cookieNameIsConsentGiven, {
  expires,
  ...moduleOptions.cookieOptions,
})

const cookieCookiesEnabledIds = useCookie(
  moduleOptions.cookieNameCookiesEnabledIds,
  {
    expires,
    ...moduleOptions.cookieOptions,
  },
)

// computations
const isSaved = computed(
  () =>
    getCookieIds(cookiesEnabled.value || [])
      .sort()
      .join(COOKIE_ID_SEPARATOR) !==
    getCookieIds(localCookiesEnabled.value).sort().join(COOKIE_ID_SEPARATOR),
)
const localeStrings = computed(() => moduleOptions.localeTexts[locale])

// methods
const acceptAll = () => {
  setCookies({
    cookiesOptionalEnabled: moduleOptions.cookies.optional,
    isConsentGiven: true,
  })
}
const acceptPartial = () => {
  const localCookiesEnabledIds = getCookieIds(localCookiesEnabled.value)

  setCookies({
    cookiesOptionalEnabled: moduleOptions.cookies.optional.filter((cookie) =>
      localCookiesEnabledIds.includes(cookie.id),
    ),
    isConsentGiven: true,
  })
}
const acceptNecessary = () => {
  setCookies({
    cookiesOptionalEnabled: [],
    isConsentGiven: true,
  })
}
const acceptNone = () => {
  setCookies({
    cookiesOptionalEnabled: [],
    isConsentGiven: false,
  })
}
const getDescription = (description: Translatable) =>
  `${
    moduleOptions.isDashInDescriptionEnabled === false ? '' : '-'
  } ${resolveTranslatable(description, locale)}`
const getName = (name: Translatable) => {
  return name === 'functional'
    ? localeStrings.value?.cookiesFunctional
    : resolveTranslatable(name, locale)
}
const init = () => {
  nuxtApp.$cookies.locale.value = locale
}
const onModalClick = () => {
  if (moduleOptions.closeModalOnClickOutside) {
    isModalActive.value = false
  }
}
const loadScripts = (cookies: Cookie[]) => {
  for (const { src } of cookies) {
    if (!src) continue

    // a script that is on the page already must not run a second time
    const isPresent = [...document.head.querySelectorAll('script')].some(
      (script) => script.getAttribute('src') === src,
    )
    if (isPresent) continue

    const script = document.createElement('script')
    script.src = src
    document.head.appendChild(script)
  }
}
const setCookies = ({
  cookiesOptionalEnabled: cookiesOptionalEnabledNew,
  isConsentGiven: isConsentGivenNew,
}: {
  cookiesOptionalEnabled: Cookie[]
  isConsentGiven: boolean
}) => {
  isConsentGiven.value = isConsentGivenNew // must come before an update to `cookiesEnabled`
  cookiesEnabled.value = isConsentGivenNew
    ? [
        ...moduleOptions.cookies.necessary,
        ...moduleOptions.cookies.optional.filter((cookieOptional: Cookie) =>
          cookiesOptionalEnabledNew.includes(cookieOptional),
        ),
      ]
    : []
  cookiesEnabledIds.value = isConsentGivenNew
    ? getCookieIds(cookiesEnabled.value)
    : []
}
const toggleButton = ($event: MouseEvent) => {
  ;(
    ($event.target as HTMLButtonElement | null)
      ?.nextSibling as HTMLLabelElement | null
  )?.click()
}
const toggleCookie = (cookie: Cookie) => {
  const cookieIndex = getCookieIds(localCookiesEnabled.value).indexOf(cookie.id)

  if (cookieIndex < 0) {
    localCookiesEnabled.value.push(cookie)
  } else {
    localCookiesEnabled.value.splice(cookieIndex, 1)
  }
}
const toggleLabel = ($event: KeyboardEvent) => {
  if ($event.key === ' ') ($event.target as HTMLLabelElement | null)?.click()
}

// lifecycle
onBeforeMount(() => {
  if (moduleOptions.colors) {
    const variables: Record<string, string> = {}

    for (const key in moduleOptions.colors) {
      variables[`cookie-control-${key}`] = `${moduleOptions.colors[key]}`
    }

    setCssVariables(variables)
  }
})
onMounted(() => {
  isMounted.value = true

  // opened only after hydration, as the server never renders the modal
  if (moduleOptions.isModalForced && !isConsentGiven.value) {
    isModalActive.value = true
  }

  // consent restored from cookies does not trigger the watcher below, so load the scripts of returning visitors here
  if (isConsentGiven.value) {
    loadScripts(cookiesEnabled.value || [])
  }

  // from now on, the bar's visibility is up to the component, so the attribute set by the plugin's head script must not hide it anymore
  watch(
    isConsentGiven,
    (current) => {
      if (!current)
        document.documentElement.removeAttribute(HTML_ATTRIBUTE_CONSENT)
    },
    { immediate: true },
  )
})
watch(
  () => cookiesEnabled.value,
  (current, _previous) => {
    localCookiesEnabled.value = [...(current || [])]

    if (isConsentGiven.value) {
      cookieCookiesEnabledIds.value = getCookieIds(current || []).join(
        COOKIE_ID_SEPARATOR,
      )

      loadScripts(current || [])
    } else {
      cookieCookiesEnabledIds.value = undefined
    }

    // delete formerly enabled cookies that are now disabled
    const cookiesOptionalDisabled = moduleOptions.cookies.optional.filter(
      (cookieOptional) => !(current || []).includes(cookieOptional),
    )

    for (const cookieOptionalDisabled of cookiesOptionalDisabled) {
      if (!cookieOptionalDisabled.targetCookieIds) continue

      for (const cookieOptionalDisabledId of cookieOptionalDisabled.targetCookieIds) {
        removeCookie(cookieOptionalDisabledId)
      }

      if (cookieOptionalDisabled.src) {
        for (const script of [
          ...document.head.querySelectorAll(
            `script[src="${cookieOptionalDisabled.src}"]`,
          ),
        ]) {
          script.parentNode?.removeChild(script)
        }
      }
    }
  },
  { deep: true },
)

watch(isConsentGiven, (current, _previous) => {
  if (current === undefined) {
    cookieIsConsentGiven.value = undefined
  } else {
    cookieIsConsentGiven.value = current ? allCookieIdsString : '0'
  }
})

const templateRefDialog = useTemplateRef('dialog')
watch(isModalActive, (current, previous) => {
  if (!templateRefDialog.value) return

  if (!previous && current && !templateRefDialog.value.open) {
    templateRefDialog.value.showModal()
  }

  if (previous && !current && templateRefDialog.value.open) {
    templateRefDialog.value.close()
  }
})

watch(
  () => locale,
  (locale) => {
    nuxtApp.$cookies.locale.value = locale
  },
)

// initialization
init()

defineExpose({
  acceptAll,
  acceptPartial,
  acceptNecessary,
})
</script>
