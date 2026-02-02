import * as Yup from 'yup';

export const schema=Yup.object({

    title:Yup.string("string girilmeli").required("Boş geçilemez").min(0,"minimum uzunluk 0 olmalı")
    .max(20,"maximum uzunluk 20 haneli olmalı"),
    description:Yup.string("string girilmeli").required("Boş geçilemez").min(0,"minimum uzunluk 0 olmalı")
    .max(50,"maximum uzunluk 50 haneli olmalı"),
    image:Yup.string("string girilmeli").required("Boş geçilemez").min(0,"minimum uzunluk 0 olmalı")

})