 // 1. Ismni so'raymiz
    let ism = prompt("Ismingizni kiriting");

    // 2. Harfni so'raymiz
    let harf = prompt("Bironta harf kiriting");

    // 3. Tekshiramiz
    if (ism.includes(harf)) {
      alert(ism + " ismining ichida " + harf + " harfi mavjud");
    } else {
      alert(ism + " ismining ichida " + harf + " harfi mavjud emas");
    }