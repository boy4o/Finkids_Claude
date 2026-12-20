// Всички парични параметри за годината. Уроците и смятанията четат само оттук.
// При промяна в закона се сменя този файл, а не текстът на уроците.

export const PARAMS_YEAR = 2026;

export const params = {
  validFrom: "2026-01-01",
  /** Минимална месечна работна заплата, € (ПМС № 243/13.11.2025) */
  minMonthlyWage: 620.2,
  /** Минимална часова работна заплата, € */
  minHourlyWage: 3.74,
  /** Осигуровки за сметка на работника, % от брутото (родени след 1959 г., III категория труд) */
  employeeContributions: {
    pensionDoo: 6.58,
    sicknessMaternity: 1.4,
    unemployment: 0.4,
    pensionUniversal: 2.2,
    health: 3.2,
  },
  /** Данък върху доходите на физическите лица, % */
  incomeTax: 10,
  /** Минимална възраст за работа (15 г. за леки работи с разрешение) */
  minWorkAge: 16,
  /** Максимум часове на ден за 16–17 г. */
  maxDailyHoursUnder18: 7,
  /** Гарантиран размер на влоговете на един човек в една банка, € (ЗГВБ, чл. 9) */
  depositGuarantee: 100000,
  /** Дни, в които можеш да се откажеш от потребителски кредит без причина (ЗПК, чл. 29) */
  creditWithdrawalDays: 14,
  /** Таван на ГПР: най-много толкова пъти законната лихва (ЗПК, чл. 19, ал. 4) */
  aprCapMultiplier: 5,
  sources: [
    {
      label: "НАП: МРЗ от 01.01.2026",
      url: "https://nra.bg/wps/portal/nra/actualno/vpisvane_v_registura_na_zaetostta_vuv_vruzka_s_opredelenata_mrz_ot_01.01.2026",
    },
    {
      label: "Наръчник по осигуряване 2026: размер на вноските",
      url: "https://kik-info.com/trz/naruchnik-osiguriavane/v/2026/FISH-I.I.7.1.php",
    },
    {
      label: "Fibank: информация за гарантиране на влоговете",
      url: "https://www.fibank.bg/web/files/richeditor/documents/AddtnlInf_DepGrnt_24.07.2026.pdf",
    },
    {
      label: "Закон за потребителския кредит",
      url: "https://kik-info.com/normativna-baza/zakoni/zpk/",
    },
    {
      label: "Работа на непълнолетни: разрешения и ограничения",
      url: "https://www.innovires.com/blog/rabota-nepulnoletni.html",
    },
  ],
} as const;

export const employeeContributionRate = Object.values(params.employeeContributions).reduce(
  (sum, v) => sum + v,
  0,
);
