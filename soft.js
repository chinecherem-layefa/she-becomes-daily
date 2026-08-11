const become = document.getElementById("becomeButton");
const section = document.getElementById("section");
const quotes = document.getElementById("quotes");

const allImages = {
    0: 'foodfoodfood.jpeg',
    1: 'goldenhourglow.webp',
    2: 'highcheekbones.webp',
    3: 'itpays.webp',
    4: 'jogging.jpg',
    5: 'healthymealprep.jpeg',
    6: 'pilates.webp',
    7: 'praying.jpeg',
    8: 'shestandsout.jpeg',
    9: 'skincare.jpeg',
    10: 'softgirlambience.webp',
    11: 'speakinglife.webp',
    12: 'journaling.jpeg',
    13: 'foodbeauty.jpeg',
    14: 'visa ambience.jpeg',
    15: 'studying.jpg',
}

const allQuotes = {
    0: 'Radiance, Vibrancy, health, nourishment, happiness in every bite',
    1: 'A glowing skin is radiance mixed with health in a glass of beauty',
    2: 'High cheekbones remind the eyes that they are like the sun that sets behind the mountain',
    3: 'Self-care is stepping into the divine on the stairs of life, vitality and truth',
    4: 'Do you know that jogging can help clear your mind and lower worry?',
    5: 'You are the light of the world but what does your plate look like?',
    6: 'Pilates cares for your pelvic floor',
    7: 'A praying woman is powerfully present',
    8: 'Stand out for excellence',
    9: 'keep your face towards the sunshine and shadows will fall behind you',
    10: 'Sometimes, all a woman should do is dance in praise of her healthy body',
    11: 'Looking healthy and strong boosts your confidence by 100%',
    12: 'Journaling helps you spot patterns in your behaviour and understand your emotions. Why still sleeping on it?',
    13: 'In life, you have to operate from a place of empowered strength, which is a superset of a plate of healthiness',
    14: 'Always take living foods wherever you go. Not junks. Healthy foods. They will take you places',
    15: 'Hear the conclusion of the whole matter, study harddd'
}

become.addEventListener("click", function() {
    const randomNumber = Math.trunc(Math.random() * 16);

    section.style.background = `url('images/${allImages[randomNumber]}') no-repeat center / contain #000`;

    quotes.innerText = allQuotes[randomNumber];
})



