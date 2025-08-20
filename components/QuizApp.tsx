"use client";
import { useState } from "react";

export default function QuizPage() {
  const questions = [
    "أدرك أن التدين الصحيح سبيل للزواج الناجح.",
    "أرى أن الالتزام بالخُلق الحَسن سبيل لتأهيل الشريكين للزواج.",
    "الوعي الديني هام للخاطب والمخطوبة قبل الاختيار.",
    "أدرك صعوبة تغيير الوعي الديني للفتاة غير المتدينة.",
    "التدين الصحيح يرتبط بالأخلاقيات العالية.",
    "الزواج القائم على غير وعي ديني له العديد من السلبيات.",
    "الدين والمعاملة الطيبة مرتبطان ببعضهما البعض.",
    "التأهيل الثقافي والمعرفي قبل الخطبة من لوازم نجاح الخطبة.",
    "أدرك أن أول من أرشدنا للتأهيل قبل الخطبة هو رسول الله ﷺ.",
    "التكافؤ بين المخطوبين في الثقافة والمعرفة من عوامل التوافق في الخطبة.",
    "أسعى للإلمام بالمعارف والثقافة اللازمة للخطبة.",
    "أهتم بقراءة الكتب الخاصة بتأهيل المخطوبين ثقافياً ومعرفياً.",
    "التقارب الثقافي والفكري بين الخاطبين من عوامل التكافؤ والانسجام بينهما.",
    "أستطيع التمييز بين وسائل وجوانب التأهيل المختلفة للخطبة.",
    "الجانب النفسي من الجوانب التي ينبغي التعرف عليها في شخصية الخاطب والمخطوبة.",
    "أرى أن بيئة الفرد وأسرته تؤثر على جميع جوانب شخصيته.",
    "أتفهم اختلاف طباع البشر وتباينهم.",
    "التقارب في بعض سمات الشخصية للمخطوبين من عوامل التوافق النفسي بينهما.",
    "عدم قبول أحد الطرفين لسمات وقرارات الشريك من أسباب فشل الخطبة.",
    "الاختلافات الجذرية بين المخطوبين في السمات والميول سبباً في فشل الخطبة.",
    "إجبار أحد المخطوبين للآخر على الالتزام بعاداته يحدث فجوة بينهما.",
    "التعرف على نمط شخصية الشريك من لوازم إنجاح الخطبة.",
    "العلاقة العاطفية بين المخطوبين هي سبب في توافق الأسرتين اجتماعياً.",
    "سوء التواصل بين المخطوبين يترتب عليه العديد من المشاكل في الخطبة.",
    "التعامل مع الآخرين مهارة يجب أن يتقنها كل المخطوبين.",
    "إتقان مهارات التواصل والحوار يؤدي إلى ارتياح وتقبل المخطوبين.",
    "المشاركة الاجتماعية بين أهل المخطوبين تنمي من مستوى التوافق بينهما.",
    "أبذل جهداً لفهم سمات شخصية الطرف الآخر لتحسين المعاملة معه.",
    "أسعى لتنمية مهاراتي الاجتماعية للتكيف مع الآخرين.",
    "أدرك أهمية البحث عن العديد من مصادر للدخل المادي.",
    "أفهم المشاكل التي تترتب على تراكمات الديون والأقساط.",
    "أدرك أهمية الموازنة بين الدخل والمصروفات الشخصية.",
    "أسعى لمعرفة أهداف الادخار.",
    "أعرف الوسائل المحفزة للادخار.",
    "أحاول أن أخطط لميزانية الأسرة.",
    "أتعلم برامج وتطبيقات إلكترونية لبناء خطة مالية تزيد من استقراري المادي.",
    "أستطيع مساعدة شريكي في تنظيم جوانب النفقات المادية.",
    "أتعلم أصول الطب الوقائي والنفسي من رسول الله ﷺ.",
    "الفحص الطبي قبل الزواج من لوازم إتمام عقد الزواج.",
    "أعلم أن الطب الوقائي والعلاجي يندرج تحت التداوي بالطرق الشرعية.",
    "أعتني بالصحة الغريزية (ترويض غرائزي) قبل الخطبة.",
    "أسعى لتنمية الاهتمام بسنن الفطرة للوقاية من الأمراض.",
    "أعمل على تحسين الجوانب النفسية والروحية قبل الزواج.",
    "أقوم بعمل فحوصات طبية بصفة دورية.",
    "أسعى لفهم الاحتياجات النفسية لشريك الحياة لزيادة التفاهم.",
    "أستطيع مواجهة الضغوط النفسية التي تحدث في فترة الخطبة.",
    "أرفع من مستوى قدرتي على ضبط انفعالاتي.",
    "أهتم بالوصول للجمال الروحي عند شريكي قبل الجمال الظاهر.",
    "أحاول أن يكون لدي مفهوم واضح عن الجمال المطلوب في شريك الحياة.",
    "اختيار الشريك يتم بالموائمة والانسجام بين مطالب العقل والعاطفة.",
    "القَبول والإعجاب والانجذاب بين المخطوبين من لوازم إتمام الخطبة.",
  ];

  const options = [
    { text: "نعم", value: 3 },
    { text: "أحيانا", value: 2 },
    { text: "لا", value: 1 },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (value: number) => {
    setScore(score + value);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  const handlePrevious = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const progress = ((current + (finished ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-xl p-8">
        <div className="flex flex-col items-center mb-6">
          <h1
            className="text-3xl font-bold text-center text-gray-900 mb-1"
            dir="rtl"
          >
            مقياس التأهيل الثقافي{" "}
          </h1>
          <p className="text-gray-600 mb-6 text-lg">للدكتور عبد الرحمن منصور</p>
        </div>
        {!finished ? (
          <>
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Question {current + 1} of {questions.length}
                </span>
                <span className="text-sm font-medium text-gray-700">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            <h2 dir="rtl" className="text-2xl font-semibold text-gray-800 mb-6">
              {questions[current]}
            </h2>

            <div className="space-y-3">
              {options.map((opt, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(opt.value)}
                  className="w-full py-3 px-4 cursor-pointer rounded-xl border border-gray-300 text-gray-700 font-bold text-lg bg-gray-50 hover:bg-blue-100 hover:border-blue-400 transition"
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {current > 0 && (
              <div className="mt-4 text-center">
                <button
                  onClick={handlePrevious}
                  className="px-6 py-2 bg-gray-300 text-gray-800 rounded-xl hover:bg-gray-400 transition"
                >
                  Previous
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Your Score
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              You scored <span className="font-semibold">{score}</span> out of{" "}
              {questions.length * 3}
            </p>
            <button
              onClick={() => {
                setScore(0);
                setCurrent(0);
                setFinished(false);
              }}
              className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
            >
              Restart Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
