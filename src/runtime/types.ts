import type { Ref } from 'vue'
import type { CookieOptions } from 'nuxt/app'

import en from './locale/en'

export type Locale =
  | 'am'
  | 'ar'
  | 'az'
  | 'be'
  | 'bg'
  | 'bn'
  | 'ca'
  | 'cs'
  | 'da'
  | 'de'
  | 'en'
  | 'es'
  | 'fi'
  | 'fil'
  | 'fr'
  | 'hi'
  | 'hr'
  | 'hu'
  | 'id'
  | 'it'
  | 'ja'
  | 'km'
  | 'ko'
  | 'lt'
  | 'ms'
  | 'ne'
  | 'nl'
  | 'no'
  | 'oc'
  | 'pt-BR'
  | 'pt'
  | 'pl'
  | 'ro'
  | 'rs'
  | 'ru'
  | 'sk'
  | 'sl'
  | 'sv'
  | 'sw'
  | 'tr'
  | 'uk'
  | 'uz'
  | 'zh'

export type PartialRecord<K extends string | number | symbol, T> = Partial<
  Record<K, T>
>

export type Translatable = string | PartialRecord<Locale, string>

export enum CookieType {
  NECESSARY = 'necessary',
  OPTIONAL = 'optional',
}

export interface Cookie {
  description?: Translatable
  id: string
  isPreselected?: boolean
  name: Translatable
  links?: Record<string, Translatable | null>
  src?: string
  targetCookieIds?: string[]
}

export interface LocaleStrings {
  accept: string
  acceptAll: string
  acceptNecessary: string
  bannerDescription: string
  bannerTitle: string
  buttonCookies: string
  close: string
  cookiesFunctional: string
  cookiesNecessary: string
  cookiesOptional: string
  declineAll: string
  here: string
  iframeBlocked: string
  manageCookies: string
  modalTitle: string
  save: string
  settingsUnsaved: string
}

export interface ModuleOptions {
  _isPrerendered: boolean | undefined
  barPosition:
    | 'top-left'
    | 'top-right'
    | 'top-full'
    | 'bottom-left'
    | 'bottom-right'
    | 'bottom-full'
  /**
   * Position of the control button.
   * 'top-left', 'top-right', 'bottom-left' or 'bottom-right'.
   * @default 'bottom-right'
   */
  controlButtonPosition:
    'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  closeModalOnClickOutside: boolean
  colors: false | Record<string, unknown>
  cookieExpiryOffsetMs: number
  cookieNameCookiesEnabledIds: string
  cookieNameIsConsentGiven: string
  cookies: {
    necessary: Cookie[]
    optional: Cookie[]
  }
  cookieOptions: CookieOptions & { readonly?: false }
  isAcceptNecessaryButtonEnabled: boolean
  isControlButtonEnabled: boolean
  isCookieIdVisible: boolean
  isCssEnabled: boolean
  isCssPonyfillEnabled: boolean
  isDashInDescriptionEnabled: boolean
  isIframeBlocked: boolean
  isModalForced: boolean
  declineAllAcceptsNecessary: boolean
  locales: Locale[]
  localeTexts: PartialRecord<Locale, Partial<LocaleStrings>>
}

export const DEFAULTS: Required<ModuleOptions> = {
  _isPrerendered: undefined,
  barPosition: 'bottom-full',
  controlButtonPosition: 'bottom-right',
  closeModalOnClickOutside: false,
  colors: {
    barBackground: '#000',
    barButtonBackground: '#fff',
    barButtonColor: '#000',
    barButtonHoverBackground: '#333',
    barButtonHoverColor: '#fff',
    barTextColor: '#fff',
    checkboxActiveBackground: '#000',
    checkboxActiveCircleBackground: '#fff',
    checkboxDisabledBackground: '#ddd',
    checkboxDisabledCircleBackground: '#fff',
    checkboxInactiveBackground: '#000',
    checkboxInactiveCircleBackground: '#fff',
    controlButtonBackground: '#fff',
    controlButtonHoverBackground: '#000',
    controlButtonIconColor: '#000',
    controlButtonIconHoverColor: '#fff',
    focusRingColor: '#808080',
    modalBackground: '#fff',
    modalButtonBackground: '#000',
    modalButtonColor: '#fff',
    modalButtonHoverBackground: '#333',
    modalButtonHoverColor: '#fff',
    modalOverlay: '#000',
    modalOverlayOpacity: 0.8,
    modalTextColor: '#000',
    modalUnsavedColor: '#fff',
  },
  cookies: {
    necessary: [],
    optional: [],
  },
  cookieExpiryOffsetMs: 1000 * 60 * 60 * 24 * 365, // one year
  cookieNameIsConsentGiven: 'ncc_c',
  cookieNameCookiesEnabledIds: 'ncc_e',
  cookieOptions: {
    path: '/',
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'development' ? undefined : true,
  },
  isAcceptNecessaryButtonEnabled: true,
  isControlButtonEnabled: true,
  isCookieIdVisible: false,
  isCssEnabled: true,
  isCssPonyfillEnabled: false,
  isDashInDescriptionEnabled: true,
  isIframeBlocked: false,
  isModalForced: false,
  declineAllAcceptsNecessary: false,
  locales: ['en'],

  // TODO: use Nuxt module "i18n"
  localeTexts: { en },
}

export interface State {
  cookiesEnabled: Ref<Cookie[] | undefined>
  cookiesEnabledIds: Ref<string[] | undefined>
  isConsentGiven: Ref<boolean | undefined>
  isModalActive: Ref<boolean>
  locale: Ref<Locale>
  moduleOptions: ModuleOptions
}

declare module '#app' {
  interface NuxtApp {
    $cookies: State
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $cookies: State
  }
}

declare module '@nuxt/schema' {
  interface PublicRuntimeConfig {
    cookieControl: ModuleOptions
  }
}

declare module 'nuxt/schema' {
  interface PublicRuntimeConfig {
    cookieControl: ModuleOptions
  }
}
