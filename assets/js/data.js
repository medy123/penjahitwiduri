(function () {
  "use strict";

  var FREE_SHIP_THRESHOLD = 2000000;
  var SHIPPING = { standard: 50000, express: 150000 };
  var CONTACT_WHATSAPP = "6283172941924";

  var PRODUCTS = [
    {
      id: "aiza",
      name: "Aiza",
      price: 2245000,
      tag: "New Arrivals",
      category: "gown",
      subtitle: "Pleated Dress - Khuzama Mist",
      image:
        "https://lh3.googleusercontent.com/aida/AEtjO1U3IKaRtop5fekdAMQnX_AncEzejVKtKp4CLtkHXm4poBn_UV77XGePDrRByWxtzEnBrUt1p-FmBHbff-IUslOJgOxyhp-ZUDsKrk3VMDqWB9t-NnFxuCTjvilSz3VywesaCe6L1cRdG37dRv5E_lVNBrNXmsMyRwBrgPw4UnPdyVNgfjlOm7ObNVTgviKNVjLX0UpGKPS-IWhkA4GXo3RkiEeStNgv0R8Z3F46khn0AxmpqLJrVrWllHvN",
      color: "Khuzama Mist",
      description:
        "Rok plisir elegan dengan siluet panjang yang mengalir, dirancang untuk tampilan modest yang tetap anggun."
    },
    {
      id: "selena",
      name: "Selena",
      price: 2698000,
      tag: "New Arrivals",
      category: "gown",
      subtitle: "Long Sleeve Maxi Dress - Warda",
      image:
        "https://lh3.googleusercontent.com/aida/AP1WRLsh8to4WHDXVQ6otKOPrEooBjxZ_Z6VhJB5rAigOTn0BHTWcFwSGP7xsRfEWerao5W9yMfk90jye4j2dkQmeqTAtKjKI4w3xWY0OGtQey93zA699yPPCe5sgVIsNImXYHnvs9RWzzNes_S_QkwyNYvAn4MPOMT4_ydD-OmeOYT169XGWI9C5ocOimfkM29gR06fusix5QxGvBrElDob3bCTx4E6f2--0Y9MGFqtRVBPoFi0o8K85s0EcOkF",
      color: "Warda",
      description:
        "Gaun maxi lengan panjang dengan bahan premium yang jatuh lembut, perpaduan sempurna antara kenyamanan dan kemewahan."
    },
    {
      id: "aleena",
      name: "Aleena Lace Maxi Dress",
      price: 2879000,
      tag: "Bespoke",
      category: "gown",
      subtitle: "Lace Maxi Dress - Nasmet El Arz",
      image:
        "https://lh3.googleusercontent.com/aida/AP1WRLs52QveKtRY6r2rMwRK30xj96GVgTfcLLwSBzW7-29sIkLzhyQjbfdTHYloZSYe5lvJRzWog7J9kO4VhJ5vat_loJzwChc7Z2jP-BPA0saBdrM4Wg9rF2O_CLuewIc_BXLZvDjr-rT9XjeZygRDaFR2yX-lomJnzTlK5YXVC6slNPAy2iJEtNbcbX9HIlY5Q7ku6LfDOZIs95HXdwGii8s1L4nB2Q7_zU4l3ipJ8q6M3mk8YlVf0vMWr0Cs",
      color: "Nasmet El Arz",
      description:
        "Gaun maxi renda yang memukau dengan detail tali halus di bagian dada, dijahit dengan presisi artisan untuk siluet yang sempurna."
    },
    {
      id: "elara",
      name: "Elara",
      price: 3150000,
      tag: "New",
      category: "gown",
      subtitle: "Tailored Silk Dress - Ivory",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAnlxTEki85PKo0N9U7pmGQfwGm6MMWzn2xEHIqzC-AjQpoB-iG_OSZFt6l3PdrvaFMqvEZxIDOyPv2qq-B5-rW1w7s-6xcLAp9Gx1MqBf2nhvQysCzaeuxn-1du7agVeIb7Ppm7wQHGGI40fLEE8Jn580NvrfYNcGkjCOO3i6SKUzuEVQ8OGVJS877217vnDU-L9EYqDczcjRsEBbkrtyiZ-cWc3G9FphqFbqtCS0hBrjgPh3X3XLkWA",
      color: "Ivory",
      description:
        "Gaun sutra krem yang di-tailor rapi dengan garis bersih, menampilkan keanggunan editorial yang tenang."
    },
    {
      id: "noor",
      name: "Noor",
      price: 2450000,
      tag: "New",
      category: "gown",
      subtitle: "Embroidered Dress - Charcoal",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCKQMDq8lWoICGpaeYiqMlK_OorB749-xUtQZXIuQDn5sW9qD5g5DbdDmsVvklDJ7BmXXUfhRD2YcavcMcx3MY6nrybElslGB_STIITv-r4tTyihq8-kielOvz4i-DZNv0P21o1m1x3oSfM_Wua6u2gr_jmqwwGF5H8GW0wdft8SoBJSmRwHqN-xaMjOP5Se5k3QLqkInwnt7j3uoeFvhWUzl512t8D32e6AuPQfsVYy3WYN3IZpyHzpQ",
      color: "Charcoal",
      description:
        "Gaun berjahitan tangan halus dengan detail sulaman samar, menghadirkan kemewahan yang tenang dan tekstur yang kaya."
    },
    {
      id: "amara",
      name: "Amara",
      price: 2900000,
      tag: "New",
      category: "gown",
      subtitle: "Flowing Midi Dress - Taupe",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB0dxYKOg-f8OaTJ-F3Jpq-X4-p-JlSExSBfeSXJAuJ5VmXY6EOLW7am8Hu_Cn6E75VvmCAk0hd8WbvRcR63pmbnvwaCTRKuHWwKU8LSHiq3ZS20VPbR30yKwecJ6bwHOiuEpMYkwe5dqzkzJF8WCccneAK2INh3lV3nuC9ZwCxQXcpIvBa_ejMcG1DcyK-dBW6-I_pXqRQhD_EzATBpEP_aqmiF1s8aA_UyY9IS0QiBEGQeA6bKpfWcg",
      color: "Taupe",
      description:
        "Gaun midi mengalir dengan garis yang presisi, dipadukan dengan nuansa earthy yang hangat dan mewah."
    },
    {
      id: "sage-lace-abaya",
      name: "Sage Lace Abaya",
      price: 3500000,
      tag: "New",
      category: "abaya",
      subtitle: "Lace Detail Modest Dress",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDJcQK4RJp_Zrk4SAH0NBuK2WrzVihu543u29cokr_7IgM4rJL7tC2hyeDKZyPtNgz6Z0k--6hkfQOeLN60eoOX0GuhGS3B1VCCdbxpI2BHQBXXSNwaX8u05WubZJEshMatWAJe-IWLhbdqiNuCAulxvO4CFVRTnyRRxs60GWcU215vJKd_1UafJUqIyM8lLgdBeFfi-TZpsYWHpg6FALLS0ZDQnAsUAWyt6rs7PXTEM39b-PBjnf0Ljg",
      color: "Sage",
      description:
        "Abaya panjang sage muda dengan detail renda halus di bodice, dirancang untuk keanggunan modest yang modern."
    },
    {
      id: "blush-floral",
      name: "Blush Floral Tiered Dress",
      price: 4200000,
      tag: "New",
      category: "gown",
      subtitle: "Floral Print Tiered Dress",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDYgd2KMFFzPxIS_yFFCrE8uGsWZ8EnBPqkj2B6u3clehWiH9Jlxp-iJZzMYT1zUOgYC5tPLFHJeD2DBkr4C9HGutBMWMQZqfCwQNI_WYPRhdcM7UaOqweJLSStowKpiKnEZ-1kxyKMZNQigOVHpBbz6G-owW-5RbQykk4JTqXtCSEww9muwmo9DkJeUjalrtHykhBKwYfTDFKD5qZSgyF_XVGu8VxrMI0oAlVTnzkXiVZhdx2WLM7W8g",
      color: "Blush",
      description:
        "Gaun berlapis dengan motif floral lembut, memadukan kesan romantis dengan jahitan presisi yang rapi."
    },
    {
      id: "lavender-gown",
      name: "Lavender Pleated Gown",
      price: 4800000,
      tag: "New",
      category: "gown",
      subtitle: "Pleated Printed Gown",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDsm9_9AACGE1bMexj-EyY93x2pvJKehgrxomtuHMhv-0Bszp2lm122SX-8j_FXynogKP60NMJDCjlZBG5HDzl09i5eEuHXM9j2l-mswuL2rsxJViIFo3PS8OG7FAKPpjj4YNbqRQGweRHNDORvmmLzrw6_jfGyMuHSYBbfMu_zdRggIJUuwDy8lbGjw2kxCmm94jbh2LP6oNhc8dq5mrSoDy16QUW0r-BRSMRq45jULZI4Q1QrCmFcew",
      color: "Lavender",
      description:
        "Gaun panjang plisir dengan motif lavender dan putih yang anggun, sempurna untuk acara formal yang elegan."
    },
    {
      id: "ivory-silk",
      name: "Ivory Silk Ensemble",
      price: 5500000,
      tag: "Bespoke",
      category: "bespoke",
      subtitle: "Bespoke Silk Set",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAA7ttgzPmaKg0mceUBscuLZhpGfs9Mbc-U4aBnh5UzZuEKIwZuhrY2Epri-TyicKRfzvTVm-GCQW73Dw1srV3sTlrNbeUpk7HaUWslBWiJ1ZVc7r8vaWXItpfljmoW8GipILdxX2QK3LH8avYtNevP86jTS6TuXbZ0U73C6zchh4QnO-BoMKMyp6e_AXeY4EVoAv2KUMrnyibFF-Y9VMpSawT6GkbEsfxWcrGB9BoX3n4whKX5TVBUAw",
      color: "Ivory",
      description:
        "Setelan sutra ivory hasil jahitan bespoke, fokus pada kehalusan material dan detail artisan yang presisi."
    },
    {
      id: "charcoal-blazer",
      name: "Charcoal Wool Blazer",
      price: 4500000,
      tag: "Bespoke",
      category: "bespoke",
      subtitle: "Bespoke Fit Blazer",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDjyt9zFz_BM9_ckKHDvk599byomMn2PLF_fwaAKstzG5Z_oafsqDQHmjZC0ONvh3SpuI6oiXbwCqEq79MaPblJcFg8f7yKY2kInaJIHwCsWrCtMDyBxL7lbI1hZrzaLckLOa33_YurO9hO1QT88KaEm7tR_vCXpfwF_KdWc1w_F8AkZ-6r6wd7B0VaGHdP8wuLg1WnW2UBghq-diUEUN_3Sv4chojf3-xZ5phudMg4v15f6qTMo4UQqg",
      color: "Charcoal",
      description:
        "Blazer wol charcoal dengan potongan bespoke yang tegas, menampilkan tekstur kain premium di bawah pencahayaan lembut."
    },
    {
      id: "white-oxford",
      name: "Classic White Oxford",
      price: 1200000,
      tag: "Bespoke",
      category: "bespoke",
      subtitle: "Crisp Cotton Dress Shirt",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuALCmTLtrQIK3Wq29ltFvXyxl2mURC9MA4byzUv-rkY4dvvq3w944-oYep7nYHQIBdk4TrrScI_dPH9UuwTD4Bkc0n0Zt7vZvphVmO9oFE8FwusTc8zKY6EJQZ6yBfxiVK3a6UpXYRsDBj-VZg76fGj-16nFwKu6kuQhSmln7HnoOSqoQn4Wab_6OOLhcZpl-Jx9WB7bvQXgL_-FHVqq_e52Nl8VIqyQG4qM16Q8I19SeanWZ4DjkvzuA",
      color: "White",
      description:
        "Kemeja putih oxford berbahan katun premium dengan potongan slim fit, ditenun rapi untuk kesan formal yang bersih."
    }
  ];

  var NAV = [
    { key: "home", label: "Beranda", href: "index.html" },
    { key: "new", label: "New Arrivals", href: "new-arrivals.html" },
    { key: "collections", label: "Collections", href: "koleksi-gaun.html" },
    { key: "tailoring", label: "Custom Tailoring", href: "custom-tailoring.html" },
    { key: "about", label: "About", href: "tentang-kami.html" },
    { key: "contact", label: "Contact", href: "kontak-konsultasi.html" }
  ];

  window.WiduriData = {
    PRODUCTS: PRODUCTS,
    NAV: NAV,
    SHIPPING: SHIPPING,
    FREE_SHIP_THRESHOLD: FREE_SHIP_THRESHOLD,
    CONTACT_WHATSAPP: CONTACT_WHATSAPP
  };
})();
