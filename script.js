// Интерактивность лонгрида. Тексты вопросов и ответов можно редактировать в массиве quizQuestions.
const progress = document.getElementById('progress');
window.addEventListener('scroll', () => { const max = document.documentElement.scrollHeight - window.innerHeight; progress.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`; });
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
menuToggle.addEventListener('click', () => mobileNav.classList.toggle('open'));
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));

document.querySelectorAll('.tool-card').forEach(card => card.addEventListener('click', () => {
  document.getElementById('toolDetail').innerHTML = `<span class="detail-label">ИНСТРУМЕНТ МОТИВАЦИИ</span><h3>${card.dataset.title}</h3><p>${card.dataset.desc}</p>`;
  document.querySelectorAll('.tool-card').forEach(c => c.classList.remove('active'));
  card.classList.add('active');
}));

const quizQuestions = [
 {q:'Что является основной целью системы мотивации персонала?',a:['Увеличение количества корпоративных мероприятий','Согласование интересов сотрудников и целей организации','Только сокращение расходов на оплату труда','Установление одинаковых премий для всех'],correct:1,why:'Система мотивации должна помогать согласовать цели предприятия с потребностями и вкладом работников.'},
 {q:'Какой инструмент относится к нематериальной мотивации?',a:['Ежемесячная премия','Доплата за ночные смены','Публичное признание профессиональных достижений','Повышение должностного оклада'],correct:2,why:'Признание достижений не является прямой денежной выплатой и относится к нематериальным стимулам.'},
 {q:'Что, согласно двухфакторной теории Ф. Герцберга, относится к мотиваторам?',a:['Безопасность рабочего места','Условия труда','Политика компании','Достижения и признание'],correct:3,why:'Достижения, признание, ответственность и развитие связаны с содержанием работы и выступают мотиваторами.'},
 {q:'Какой показатель помогает оценить движение сотрудников из организации?',a:['Текучесть кадров','Средний возраст оборудования','Объём продаж на рынке','Количество рекламных публикаций'],correct:0,why:'Текучесть кадров отражает интенсивность выбытия работников за определённый период.'},
 {q:'Почему нельзя оценивать мотивацию только по одному показателю?',a:['Показатели персонала нельзя измерять','Один показатель не отражает все причины и результаты мотивации','Любая оценка должна быть только экспертной','Показатели всегда противоречат друг другу'],correct:1,why:'Нужен комплекс количественных и качественных показателей, а также анализ внешних факторов.'}
];
let qIndex=0, score=0, chosen=null, locked=false;
const qText=document.getElementById('questionText'), answers=document.getElementById('answers'), next=document.getElementById('nextQuestion');
function renderQuestion(){const q=quizQuestions[qIndex];chosen=null;locked=false;document.getElementById('qCurrent').textContent=String(qIndex+1).padStart(2,'0');document.getElementById('questionMeta').textContent=`ВОПРОС ${qIndex+1} ИЗ ${quizQuestions.length}`;document.getElementById('quizProgress').style.width=`${(qIndex+1)/quizQuestions.length*100}%`;qText.textContent=q.q;answers.innerHTML='';q.a.forEach((answer,i)=>{const b=document.createElement('button');b.className='answer';b.textContent=`${String.fromCharCode(65+i)}. ${answer}`;b.addEventListener('click',()=>selectAnswer(i));answers.appendChild(b)});next.disabled=true;next.innerHTML=qIndex===quizQuestions.length-1?'Завершить тест <span>→</span>':'Ответить <span>→</span>';document.getElementById('answerHint').textContent='Выберите один вариант ответа';}
function selectAnswer(i){if(locked)return;chosen=i;answers.querySelectorAll('.answer').forEach((b,n)=>b.classList.toggle('selected',n===i));next.disabled=false;document.getElementById('answerHint').textContent='Ответ выбран. Нажмите «Ответить».';}
next.addEventListener('click',()=>{if(chosen===null||locked)return;locked=true;const q=quizQuestions[qIndex];if(chosen===q.correct)score++;answers.querySelectorAll('.answer').forEach((b,n)=>{if(n===q.correct)b.classList.add('correct');else if(n===chosen)b.classList.add('wrong');b.disabled=true});document.getElementById('answerHint').textContent=q.why;next.innerHTML=qIndex===quizQuestions.length-1?'Посмотреть результат <span>→</span>':'Следующий вопрос <span>→</span>';next.onclick=advanceQuestion;});
function advanceQuestion(){next.onclick=null;qIndex++;if(qIndex<quizQuestions.length){renderQuestion();}else showResult();}
function showResult(){document.getElementById('quizBox').hidden=true;const result=document.getElementById('quizResult');result.hidden=false;document.getElementById('resultTitle').textContent=score===5?'Отличный результат!':score>=3?'Хорошее понимание темы':'Есть что повторить';document.getElementById('resultText').textContent=`Правильных ответов: ${score} из ${quizQuestions.length}. ${score>=4?'Вы хорошо усвоили основные понятия и методы оценки.':'Рекомендуем ещё раз изучить теоретические основы и показатели эффективности.'}`;}
document.getElementById('restartQuiz').addEventListener('click',()=>{qIndex=0;score=0;document.getElementById('quizBox').hidden=false;document.getElementById('quizResult').hidden=true;next.onclick=null;renderQuestion();});
renderQuestion();
