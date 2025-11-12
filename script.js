// देसी मॉडल वीडियो - Desi Model Videos JavaScript

// हीरो इमेज लोड करना - Load Hero Images
document.addEventListener('DOMContentLoaded', function() {
    loadRoundCarousel();
    loadHeroImages();
    loadGalleryImages();
    startCountdown();
    trackVisitors();
});

// राउंड कैरोसेल लोड करना - Load Round Carousel
function loadRoundCarousel() {
    const carousel = document.getElementById('roundCarousel');
    if (!carousel) return;
    
    // देसी फोल्डर से रैंडम इमेज लेना
    const desiImages = getDesiImages();
    const selectedImages = getRandomItems(desiImages, 20);
    
    // दो बार डुप्लीकेट करना - infinite scroll के लिए
    const allImages = [...selectedImages, ...selectedImages];
    
    // कैरोसेल ट्रैक बनाना
    const track = document.createElement('div');
    track.className = 'carousel-track';
    
    allImages.forEach(img => {
        const item = document.createElement('div');
        item.className = 'carousel-item';
        
        const photo = document.createElement('img');
        photo.src = img;
        photo.alt = 'देसी मॉडल';
        photo.className = 'round-photo';
        photo.loading = 'lazy';
        
        // क्लिक पर प्लान सेक्शन पर जाएं
        photo.addEventListener('click', function() {
            document.getElementById('plans').scrollIntoView({ behavior: 'smooth' });
        });
        
        item.appendChild(photo);
        track.appendChild(item);
    });
    
    carousel.appendChild(track);
}

// हीरो सेक्शन में इमेज दिखाना - Show images in hero section
function loadHeroImages() {
    const imageGrid = document.getElementById('imageGrid');
    if (!imageGrid) return;
    
    // देसी फोल्डर से रैंडम 4 इमेज लेना
    const desiImages = getDesiImages();
    const randomImages = getRandomItems(desiImages, 4);
    
    randomImages.forEach(img => {
        const imgElement = document.createElement('img');
        imgElement.src = img;
        imgElement.alt = 'देसी मॉडल';
        imgElement.loading = 'lazy';
        imageGrid.appendChild(imgElement);
    });
}

// गैलरी में इमेज दिखाना - Show images in gallery
function loadGalleryImages() {
    const galleryScroll = document.getElementById('galleryScroll');
    if (!galleryScroll) return;
    
    // देसी फोल्डर से सभी इमेज लेना
    const desiImages = getDesiImages();
    const randomImages = getRandomItems(desiImages, 10);
    
    randomImages.forEach(img => {
        const imgElement = document.createElement('img');
        imgElement.src = img;
        imgElement.alt = 'देसी मॉडल';
        imgElement.loading = 'lazy';
        galleryScroll.appendChild(imgElement);
    });
}

// देसी इमेज की लिस्ट - List of desi images
function getDesiImages() {
    const images = [
        'desi/desi.model.hub_1564352157_2098260436646800502_7019642334.jpg',
        'desi/desi.model.hub_1564352587_2098264044024955130_7019642334.jpg',
        'desi/desi.model.hub_1564352645_2098264529431877689_7019642334.jpg',
        'desi/desi.model.hub_1564352777_2098265634890851311_7019642334.jpg',
        'desi/desi.model.hub_1564352920_2098266831844728117_7019642334.jpg',
        'desi/desi.model.hub_1564353108_2098268411461564659_7019642334.jpg',
        'desi/desi.model.hub_1564353461_2098271376834350943_7019642334.jpg',
        'desi/desi.model.hub_1564353504_2098271731336914970_7019642334.jpg',
        'desi/desi.model.hub_1564353626_2098272758949939171_7019642334.jpg',
        'desi/desi.model.hub_1564378104_2098478096496049760_7019642334.jpg',
        'desi/desi.model.hub_1564379126_2098486665417162162_7019642334.jpg',
        'desi/desi.model.hub_1564379312_2098488228852520497_7019642334.jpg',
        'desi/desi.model.hub_1564379378_2098488782349477089_7019642334.jpg',
        'desi/desi.model.hub_1564382716_2098516784605205394_7019642334.jpg',
        'desi/desi.model.hub_1564414019_2098779372395976431_7019642334.jpg',
        'desi/desi.model.hub_1564414081_2098779891004999185_7019642334.jpg',
        'desi/desi.model.hub_1564421510_2098842206702222774_7019642334.jpg',
        'desi/desi.model.hub_1564421630_2098843218519494362_7019642334.jpg',
        'desi/desi.model.hub_1564486311_2099385799506028964_7019642334.jpg',
        'desi/desi.model.hub_1564486660_2099388731131482484_7019642334.jpg',
        'desi/desi.model.hub_1564486911_2099390834877128348_7019642334.jpg',
        'desi/desi.model.hub_1564521978_2099684997976289533_7019642334.jpg',
        'desi/desi.model.hub_1564522070_2099685769308639248_7019642334.jpg',
        'desi/desi.model.hub_1564522161_2099686534962191034_7019642334.jpg',
        'desi/desi.model.hub_1564598938_2100330587152172037_7019642334.jpg',
        'desi/desi.model.hub_1564599023_2100331296148750818_7019642334.jpg',
        'desi/desi.model.hub_1564663618_2100873156377757081_7019642334.jpg',
        'desi/desi.model.hub_1564664398_2100879703326310238_7019642334.jpg',
        'desi/desi.model.hub_1565418241_2107203400036050579_7019642334.jpg',
        'desi/desi.model.hub_1565418549_2107205982234100428_7019642334.jpg',
        'desi/desi.model.hub_1565902842_2111268525965763828_7019642334.jpg',
        'desi/desi.model.hub_1565902842_2111268525974093113_7019642334.jpg',
        'desi/desi.model.hub_1565902842_2111268525982542541_7019642334.jpg',
        'desi/desi.model.hub_1570635663_2150970304122757269_7019642334.jpg',
        'desi/desi.model.hub_1597094868_2372926200099603056_7019642334.jpg',
        'desi/desi.model.hub_1597235519_2374106072226353483_7019642334.jpg',
        'desi/desi.model.hub_1597235895_2374109224656861584_7019642334.jpg',
        'desi/desi.model.hub_1597236383_2374113318020801047_7019642334.jpg',
        'desi/desi.model.hub_1597236969_2374118229173194567_7019642334.jpg',
        'desi/desi.model.hub_1600722614_2403357943159815692_7019642334.jpg',
        'desi/desi.model.hub_1620114009_2566024749798697391_7019642334.jpg',
        'desi/desi.model.hub_1640500411_2737038289708959117_7019642334.jpg'
    ];
    return images;
}

// रैंडम आइटम चुनना - Get random items
function getRandomItems(array, count) {
    const shuffled = array.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// काउंटडाउन टाइमर - Countdown Timer
function startCountdown() {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    if (!hoursElement || !minutesElement || !secondsElement) return;
    
    // 24 घंटे का काउंटडाउन
    let totalSeconds = 24 * 60 * 60;
    
    function updateTimer() {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        
        hoursElement.textContent = String(hours).padStart(2, '0');
        minutesElement.textContent = String(minutes).padStart(2, '0');
        secondsElement.textContent = String(seconds).padStart(2, '0');
        
        if (totalSeconds > 0) {
            totalSeconds--;
        } else {
            totalSeconds = 24 * 60 * 60; // रीसेट - Reset
        }
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// विजिटर ट्रैकिंग - Visitor Tracking
function trackVisitors() {
    // लोकल स्टोरेज में विजिटर काउंट स्टोर करना
    let totalVisits = localStorage.getItem('totalVisits') || 0;
    totalVisits = parseInt(totalVisits) + 1;
    localStorage.setItem('totalVisits', totalVisits);
    
    // पेज लोड टाइम ट्रैक करना
    const loadTime = performance.now();
    console.log('पेज लोड टाइम:', Math.round(loadTime), 'ms');
    
    // विजिट टाइम स्टोर करना
    const visitTime = new Date().toLocaleString('hi-IN');
    console.log('विजिट टाइम:', visitTime);
}

// प्लान बटन क्लिक ट्रैकिंग - Plan button click tracking
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-plan')) {
        const plan = e.target.closest('.plan-card').querySelector('.plan-badge').textContent;
        console.log('प्लान चुना:', plan);
        
        // लोकल स्टोरेज में सेव करना
        let planClicks = JSON.parse(localStorage.getItem('planClicks') || '{}');
        planClicks[plan] = (planClicks[plan] || 0) + 1;
        localStorage.setItem('planClicks', JSON.stringify(planClicks));
    }
});

// स्मूथ स्क्रॉलिंग - Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// स्क्रॉल एनीमेशन - Scroll Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// सभी सेक्शन को ऑब्जर्व करना
document.querySelectorAll('.section-title, .step, .plan-card, .benefit, .review').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// गैलरी ऑटो स्क्रॉल - Gallery Auto Scroll
const galleryScroll = document.getElementById('galleryScroll');
if (galleryScroll) {
    let scrollPos = 0;
    let scrollDirection = 1;
    
    setInterval(() => {
        if (!document.hidden) {
            scrollPos += scrollDirection * 2;
            galleryScroll.scrollLeft = scrollPos;
            
            // दिशा बदलना जब अंत पर पहुंचे
            if (scrollPos >= galleryScroll.scrollWidth - galleryScroll.clientWidth) {
                scrollDirection = -1;
            } else if (scrollPos <= 0) {
                scrollDirection = 1;
            }
        }
    }, 50);
}

// लोडिंग स्पीड मेजरमेंट
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log('✅ पेज पूरी तरह लोड हो गया:', Math.round(loadTime / 1000), 'सेकंड');
    console.log('✅ Page fully loaded:', Math.round(loadTime / 1000), 'seconds');
});

// एरर हैंडलिंग - Error Handling
window.addEventListener('error', function(e) {
    console.error('Error:', e.message);
}, true);

// इमेज लोड एरर हैंडलिंग
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.log('इमेज लोड नहीं हुई:', e.target.src);
        e.target.style.display = 'none';
    }
}, true);

// मोबाइल मेनू टॉगल - Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        alert('मेनू जल्द आ रहा है!\nMenu coming soon!');
    });
}

// पेज विजिबिलिटी चेंज
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('पेज छुपा हुआ है');
    } else {
        console.log('पेज वापस दिख रहा है');
    }
});

// 1000+ भारतीय नाम - Indian Names for Notifications
const indianNames = [
    "Rajesh Kumar", "Amit Sharma", "Suresh Patel", "Vijay Singh", "Rahul Gupta",
    "Sanjay Kumar", "Anil Verma", "Prakash Yadav", "Manoj Kumar", "Deepak Singh",
    "Rohit Sharma", "Ajay Kumar", "Vikas Gupta", "Sachin Joshi", "Ashok Kumar",
    "Ravi Kumar", "Mohit Sharma", "Naveen Kumar", "Pankaj Singh", "Dinesh Yadav",
    "Ramesh Kumar", "Santosh Gupta", "Mukesh Sharma", "Yogesh Kumar", "Rakesh Patel",
    "Pradeep Kumar", "Sandeep Singh", "Manish Gupta", "Lokesh Kumar", "Sunil Sharma",
    "Arjun Singh", "Karan Patel", "Vishal Kumar", "Nitin Gupta", "Ankur Sharma",
    "Gaurav Kumar", "Abhishek Singh", "Shubham Gupta", "Akash Sharma", "Harsh Kumar",
    "Varun Singh", "Aryan Patel", "Dev Kumar", "Rohan Gupta", "Aditya Sharma",
    "Krishna Kumar", "Shyam Singh", "Gopal Patel", "Mohan Gupta", "Sohan Sharma",
    "Ramakant Kumar", "Balkrishna Singh", "Jagdish Patel", "Hariprasad Gupta", "Raghunath Sharma",
    "Narendra Kumar", "Mahendra Singh", "Surendra Patel", "Jitendra Gupta", "Upendra Sharma",
    "Dharmendra Kumar", "Gajendra Singh", "Rajendra Patel", "Birendra Gupta", "Devendra Sharma",
    "Prashant Kumar", "Nishant Singh", "Sushant Patel", "Shashank Gupta", "Ankit Sharma",
    "Sumit Kumar", "Lalit Singh", "Tarun Patel", "Arun Gupta", "Kiran Sharma",
    "Chandan Kumar", "Ranjan Singh", "Madan Patel", "Kishore Gupta", "Kishor Sharma",
    "Dhiraj Kumar", "Neeraj Singh", "Suraj Patel", "Piyush Gupta", "Ayush Sharma",
    "Ritesh Kumar", "Hitesh Singh", "Mahesh Patel", "Kamlesh Gupta", "Jignesh Sharma",
    "Bharat Kumar", "Bhanu Singh", "Bhuvan Patel", "Bhavesh Gupta", "Bhaskar Sharma",
    "Tushar Kumar", "Pranav Singh", "Sagar Patel", "Aman Gupta", "Yash Sharma",
    "Virat Kumar", "Rohit Singh", "Kartik Patel", "Aryan Gupta", "Vivek Sharma",
    "Shivam Kumar", "Aarav Singh", "Atharv Patel", "Aakash Gupta", "Abhinav Sharma",
    "Advait Kumar", "Advik Singh", "Agrim Patel", "Ahaan Gupta", "Ahir Sharma",
    "Akshay Kumar", "Aniket Singh", "Anmol Patel", "Ansh Gupta", "Arnav Sharma",
    "Arush Kumar", "Atharva Singh", "Atulya Patel", "Avyaan Gupta", "Ayaan Sharma",
    "Balram Kumar", "Brijesh Singh", "Chetan Patel", "Chirag Gupta", "Daksh Sharma",
    "Darshan Kumar", "Dhruv Singh", "Dushyant Patel", "Eklavya Gupta", "Gagan Sharma",
    "Ganesh Kumar", "Gautam Singh", "Girish Patel", "Gorav Gupta", "Hardik Sharma",
    "Harish Kumar", "Hemant Singh", "Indra Patel", "Ishaan Gupta", "Jaideep Sharma",
    "Jai Kumar", "Jayant Singh", "Jayesh Patel", "Jeevan Gupta", "Kailash Sharma",
    "Kalyan Kumar", "Kamesh Singh", "Kanishk Patel", "Kapil Gupta", "Karthik Sharma",
    "Kaushik Kumar", "Keshav Singh", "Kunal Patel", "Lakshay Gupta", "Lakshman Sharma",
    "Madhukar Kumar", "Madhur Singh", "Manan Patel", "Mangesh Gupta", "Mayank Sharma",
    "Mihir Kumar", "Milan Singh", "Milind Patel", "Mithun Gupta", "Naman Sharma",
    "Namit Kumar", "Nandan Singh", "Narayan Patel", "Navin Gupta", "Nihar Sharma",
    "Nikhil Kumar", "Nilesh Singh", "Nimit Patel", "Nipun Gupta", "Nishkarsh Sharma",
    "Omkar Kumar", "Parag Singh", "Param Patel", "Paresh Gupta", "Parth Sharma",
    "Pavan Kumar", "Pranay Singh", "Prasad Patel", "Pratap Gupta", "Pratik Sharma",
    "Praveen Kumar", "Puneet Singh", "Purushottam Patel", "Raghav Gupta", "Raj Sharma",
    "Rajat Kumar", "Raju Singh", "Rakshit Patel", "Raman Gupta", "Ranjit Sharma",
    "Ratan Kumar", "Ratnesh Singh", "Raunak Patel", "Ravi Gupta", "Reyansh Sharma",
    "Rishabh Kumar", "Ritik Singh", "Rudra Patel", "Rushil Gupta", "Sachin Sharma",
    "Sahil Kumar", "Samarth Singh", "Sambhav Patel", "Sameer Gupta", "Samir Sharma",
    "Sarthak Kumar", "Sarvesh Singh", "Satish Patel", "Satya Gupta", "Saurabh Sharma",
    "Shivansh Kumar", "Shivang Singh", "Shivendra Patel", "Shreyas Gupta", "Shrey Sharma",
    "Siddharth Kumar", "Somnath Singh", "Sourabh Patel", "Sriram Gupta", "Subhash Sharma",
    "Sujit Kumar", "Sumant Singh", "Sumeet Patel", "Suneet Gupta", "Sunny Sharma",
    "Swapnil Kumar", "Tanmay Singh", "Tanuj Patel", "Tapan Gupta", "Tapas Sharma",
    "Tej Kumar", "Tejas Singh", "Trilok Patel", "Tushar Gupta", "Uday Sharma",
    "Udayan Kumar", "Udit Singh", "Ujjwal Patel", "Umang Gupta", "Umesh Sharma",
    "Utkarsh Kumar", "Vaibhav Singh", "Vaishnav Patel", "Vallabh Gupta", "Vimal Sharma",
    "Vinay Kumar", "Vineet Singh", "Vinod Patel", "Vipul Gupta", "Viraj Sharma",
    "Viral Kumar", "Viren Singh", "Vishwas Patel", "Yashwant Gupta", "Yatin Sharma",
    "Yogendra Kumar", "Yuvraj Singh", "Aakarsh Patel", "Aalok Gupta", "Aashish Sharma",
    "Abdul Khan", "Aftab Ahmed", "Afroz Khan", "Akbar Ali", "Akram Khan",
    "Arif Ahmed", "Arshad Khan", "Asif Ali", "Azhar Khan", "Faisal Ahmed",
    "Farhan Khan", "Farooque Ali", "Imran Khan", "Irfan Ahmed", "Javed Khan",
    "Junaid Ali", "Kaif Khan", "Kamran Ahmed", "Khalid Khan", "Mustafa Ali",
    "Nadeem Khan", "Nasir Ahmed", "Nazim Khan", "Rashid Ali", "Riyaz Khan",
    "Rizwan Ahmed", "Sabir Khan", "Sadiq Ali", "Salim Khan", "Sohail Ahmed",
    "Syed Ali", "Tahir Khan", "Tariq Ahmed", "Wasim Khan", "Zakir Ali",
    "Zubair Khan", "Abhijit Das", "Amar Das", "Anupam Das", "Bijoy Das",
    "Debashis Das", "Gouranga Das", "Kamal Das", "Parimal Das", "Pranab Das",
    "Prasenjit Das", "Raju Das", "Samir Das", "Sandip Das", "Santanu Das",
    "Soumya Das", "Subrata Das", "Suman Das", "Tapas Das", "Ujjal Das",
    "Murali Krishna", "Venkat Reddy", "Ramesh Babu", "Suresh Reddy", "Srikanth Rao",
    "Prasad Kumar", "Krishna Murthy", "Venkatesh Reddy", "Nagaraj Rao", "Srinivas Kumar",
    "Mahesh Babu", "Ravi Teja", "Sunil Reddy", "Kishore Kumar", "Bharat Reddy",
    "Anil Kumar Reddy", "Mohan Rao", "Rajasekhar Reddy", "Anand Kumar", "Prakash Rao",
    "Ajith Kumar", "Ashwin Kumar", "Bala Kumar", "Bharath Kumar", "Deepak Kumar",
    "Dinesh Kumar", "Ganesh Kumar", "Hariharan Kumar", "Jagadish Kumar", "Karthik Kumar",
    "Mahendra Kumar", "Naveen Kumar", "Praveen Kumar", "Rajesh Kumar", "Ramesh Kumar",
    "Sachin Tendulkar", "Virender Sehwag", "Harbhajan Singh", "Yuvraj Singh", "MS Dhoni",
    "Sunil Gavaskar", "Kapil Dev", "Sourav Ganguly", "Rahul Dravid", "Anil Kumble",
    "Akshay Kumar", "Salman Khan", "Shah Rukh Khan", "Hrithik Roshan", "Ranbir Kapoor",
    "Varun Dhawan", "Ranveer Singh", "Sidharth Malhotra", "Arjun Kapoor", "Tiger Shroff",
    "Govind Sharma", "Hari Singh", "Ishwar Patel", "Jagannath Gupta", "Keshav Sharma",
    "Laxman Kumar", "Madhav Singh", "Naren Patel", "Om Gupta", "Prem Sharma",
    "Ramdas Kumar", "Shantanu Singh", "Trilochan Patel", "Udai Gupta", "Vishnu Sharma",
    "Amit Patel", "Anand Sharma", "Arun Kumar", "Ashish Singh", "Bhavesh Patel",
    "Chetan Gupta", "Dhaval Sharma", "Harsh Kumar", "Jatin Singh", "Kaushal Patel",
    "Mehul Gupta", "Neeraj Sharma", "Paresh Kumar", "Rajnish Singh", "Sanjiv Patel",
    "Tarun Gupta", "Umesh Sharma", "Vipul Kumar", "Yash Singh", "Amit Yadav",
    "Ankit Yadav", "Bhanu Yadav", "Dharmendra Yadav", "Ghanshyam Yadav", "Hari Yadav",
    "Jagdish Yadav", "Kailash Yadav", "Lakhan Yadav", "Mahavir Yadav", "Narendra Yadav",
    "Omkar Yadav", "Pankaj Yadav", "Rakesh Yadav", "Satish Yadav", "Tarachand Yadav",
    "Udayveer Yadav", "Virendra Yadav", "Yadunath Yadav", "Bhola Yadav", "Chander Yadav",
    "Devi Yadav", "Fateh Yadav", "Gajraj Yadav", "Hanuman Yadav", "Indrajit Yadav",
    "Jagat Yadav", "Kalu Yadav", "Lalta Yadav", "Manohar Yadav", "Nathuram Yadav",
    "Pappu Yadav", "Rajkumar Yadav", "Shivpal Yadav", "Tekchand Yadav", "Upendra Yadav",
    "Vikram Yadav", "Yogendra Yadav", "Akhilesh Yadav", "Brijesh Yadav", "Chandrakant Yadav",
    "Devendra Yadav", "Girijesh Yadav", "Harikesh Yadav", "Jitendra Yadav", "Kuldeep Yadav",
    "Mahendra Yadav", "Nagendra Yadav", "Pradeep Yadav", "Rajendra Yadav", "Sukhdev Yadav",
    "Tej Bahadur Yadav", "Virendra Yadav", "Yashvant Yadav", "Balbir Singh", "Darshan Singh",
    "Gurpreet Singh", "Harpreet Singh", "Jaswant Singh", "Kulwant Singh", "Manpreet Singh",
    "Navjot Singh", "Paramjit Singh", "Ranjit Singh", "Surjit Singh", "Taranjit Singh",
    "Amarjit Singh", "Balwinder Singh", "Charanjit Singh", "Daljit Singh", "Gurcharan Singh",
    "Harbhajan Singh", "Jagtar Singh", "Kamaljit Singh", "Lakhwinder Singh", "Manjit Singh",
    "Narinder Singh", "Paramvir Singh", "Raghubir Singh", "Satinder Singh", "Tarsem Singh",
    "Uttam Singh", "Varinder Singh", "Yadvinder Singh", "Avtar Singh", "Bhupinder Singh",
    "Devinder Singh", "Gajinder Singh", "Harminder Singh", "Jarnail Singh", "Kulwinder Singh",
    "Mahinder Singh", "Niranjan Singh", "Parminder Singh", "Ravi Prakash", "Ajay Prakash",
    "Vijay Prakash", "Sanjay Prakash", "Manoj Prakash", "Suresh Prakash", "Ramesh Prakash",
    "Dinesh Prakash", "Mahesh Prakash", "Naresh Prakash", "Rajesh Prakash", "Sandeep Prakash",
    "Pradeep Prakash", "Naveen Prakash", "Praveen Prakash", "Rakesh Prakash", "Pankaj Prakash",
    "Deepak Prakash", "Atul Prakash", "Nitin Prakash", "Vishal Prakash", "Gaurav Prakash",
    "Abhishek Prakash", "Shubham Prakash", "Aman Prakash", "Akash Prakash", "Varun Prakash",
    "Brijesh Mishra", "Dhananjay Mishra", "Gajendra Mishra", "Harishchandra Mishra", "Jitendra Mishra",
    "Kamalnath Mishra", "Lalji Mishra", "Murari Mishra", "Niranjan Mishra", "Prem Mishra",
    "Ramanand Mishra", "Shivnath Mishra", "Tribhuvan Mishra", "Umakant Mishra", "Vishwanath Mishra",
    "Abhay Mishra", "Bijay Mishra", "Chandra Mishra", "Digvijay Mishra", "Gyan Mishra",
    "Hari Mishra", "Jagdamba Mishra", "Krishnanand Mishra", "Laxminath Mishra", "Madan Mishra",
    "Nand Mishra", "Prabhat Mishra", "Raghunandan Mishra", "Satyanarayan Mishra", "Tulsidas Mishra",
    "Uddhav Mishra", "Vidyanand Mishra", "Yagnesh Mishra", "Aditya Mishra", "Bharat Mishra"
];

// Purchase Notification System
let notificationInterval;
let isNotificationVisible = false;

function showPurchaseNotification() {
    if (isNotificationVisible) return;
    
    const popup = document.getElementById('purchaseNotification');
    const nameElement = document.getElementById('popupName');
    const timeElement = document.getElementById('popupTime');
    
    if (!popup) return;
    
    // रैंडम नाम चुनें
    const randomName = indianNames[Math.floor(Math.random() * indianNames.length)];
    
    // रैंडम टाइम (1-60 seconds)
    const randomSeconds = Math.floor(Math.random() * 60) + 1;
    const timeText = randomSeconds === 1 ? '1 second ago' : `${randomSeconds} seconds ago`;
    
    // Update popup content
    nameElement.textContent = randomName;
    timeElement.textContent = timeText;
    
    // Show popup
    popup.classList.add('show');
    isNotificationVisible = true;
    
    // Hide after 5 seconds
    setTimeout(() => {
        closeNotification();
    }, 5000);
}

function closeNotification() {
    const popup = document.getElementById('purchaseNotification');
    if (popup) {
        popup.classList.remove('show');
        isNotificationVisible = false;
    }
}

// Start showing notifications every 8-15 seconds
function startNotifications() {
    // First notification after 3 seconds
    setTimeout(() => {
        showPurchaseNotification();
        
        // Then show random notifications
        function scheduleNext() {
            const randomDelay = Math.floor(Math.random() * 7000) + 8000; // 8-15 seconds
            setTimeout(() => {
                showPurchaseNotification();
                scheduleNext();
            }, randomDelay);
        }
        
        scheduleNext();
    }, 3000);
}

// Start notifications when page loads
window.addEventListener('load', () => {
    startNotifications();
});

// कंसोल में वेलकम मेसेज
console.log('%c🌟 देसी मॉडल वीडियो 🌟', 'font-size: 24px; font-weight: bold; color: #FF9933;');
console.log('%cWelcome to Desi Model Videos!', 'font-size: 16px; color: #138808;');
console.log('आपका स्वागत है! / Welcome!');

// ===== SECURE ADMIN ANALYTICS SYSTEM =====
// Secret Access Key: Press Ctrl+Shift+A three times quickly to open admin panel

const SECRET_KEY = 'DESI_ADMIN_2025'; // Change this to your own secret key
let secretKeyPresses = 0;
let lastKeyTime = 0;

// Enhanced Analytics Tracking
function initAnalytics() {
    // Generate unique visitor ID
    if (!localStorage.getItem('visitorId')) {
        const visitorId = 'visitor_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('visitorId', visitorId);
        localStorage.setItem('firstVisit', new Date().toISOString());
    }
    
    // Track visit
    const today = new Date().toDateString();
    let visits = JSON.parse(localStorage.getItem('analyticsVisits') || '{}');
    
    visits.total = (visits.total || 0) + 1;
    visits.today = visits.today || {};
    visits.today[today] = (visits.today[today] || 0) + 1;
    
    localStorage.setItem('analyticsVisits', JSON.stringify(visits));
    
    // Log activity
    logActivity('Page Visit', 'User visited the website');
}

// Track Plan Clicks
function trackPlanClick(planName, planUrl) {
    const clicks = JSON.parse(localStorage.getItem('analyticsClicks') || '{}');
    clicks[planName] = (clicks[planName] || 0) + 1;
    localStorage.setItem('analyticsClicks', JSON.stringify(clicks));
    
    logActivity('Plan Click', `User clicked on ${planName}`);
    
    // Open payment link
    window.open(planUrl, '_blank');
}

// Log Activity
function logActivity(action, description) {
    const activities = JSON.parse(localStorage.getItem('activityLog') || '[]');
    const activity = {
        timestamp: new Date().toISOString(),
        action: action,
        description: description
    };
    
    activities.unshift(activity); // Add to beginning
    if (activities.length > 100) activities.pop(); // Keep only last 100
    
    localStorage.setItem('activityLog', JSON.stringify(activities));
}

// Secret Key Press Handler - Ctrl+Shift+A three times
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        const currentTime = Date.now();
        
        if (currentTime - lastKeyTime < 1000) {
            secretKeyPresses++;
        } else {
            secretKeyPresses = 1;
        }
        
        lastKeyTime = currentTime;
        
        if (secretKeyPresses === 3) {
            openAdminPanel();
            secretKeyPresses = 0;
        }
    }
});

// Alternative Access: Type "admin2025" anywhere on the page
let typedKeys = '';
document.addEventListener('keypress', function(e) {
    typedKeys += e.key;
    if (typedKeys.length > 10) {
        typedKeys = typedKeys.substr(1);
    }
    
    if (typedKeys === 'admin2025') {
        openAdminPanel();
        typedKeys = '';
    }
});

// Open Admin Panel
function openAdminPanel() {
    const panel = document.getElementById('secretAdminPanel');
    if (!panel) return;
    
    panel.style.display = 'block';
    refreshStats();
    
    console.log('%c🔐 ADMIN PANEL OPENED', 'font-size: 20px; font-weight: bold; color: #FF1493;');
}

// Close Admin Panel
function closeAdminPanel() {
    const panel = document.getElementById('secretAdminPanel');
    if (panel) {
        panel.style.display = 'none';
    }
}

// Refresh Statistics
function refreshStats() {
    const visits = JSON.parse(localStorage.getItem('analyticsVisits') || '{}');
    const clicks = JSON.parse(localStorage.getItem('analyticsClicks') || '{}');
    const activities = JSON.parse(localStorage.getItem('activityLog') || '[]');
    
    // Update visitor stats
    document.getElementById('adminTotalVisits').textContent = visits.total || 0;
    
    // Calculate unique visitors (approximate)
    const uniqueVisitors = localStorage.getItem('visitorId') ? 1 : 0;
    document.getElementById('adminUniqueVisitors').textContent = uniqueVisitors;
    
    // Today's visits
    const today = new Date().toDateString();
    const todayVisits = (visits.today && visits.today[today]) || 0;
    document.getElementById('adminTodayVisits').textContent = todayVisits;
    
    // Return visitors
    const returnVisitors = Math.max(0, (visits.total || 0) - uniqueVisitors);
    document.getElementById('adminReturnVisitors').textContent = returnVisitors;
    
    // Update plan clicks
    document.getElementById('silverClicks').textContent = (clicks['Silver'] || 0) + ' clicks';
    document.getElementById('goldClicks').textContent = (clicks['Gold'] || 0) + ' clicks';
    document.getElementById('platinumClicks').textContent = (clicks['Platinum'] || 0) + ' clicks';
    
    // Update activity log
    const activityLog = document.getElementById('activityLog');
    if (activityLog) {
        if (activities.length === 0) {
            activityLog.innerHTML = '<div class="activity-item">No recent activities</div>';
        } else {
            activityLog.innerHTML = activities.slice(0, 10).map(activity => {
                const date = new Date(activity.timestamp);
                const timeStr = date.toLocaleString('en-IN');
                return `<div class="activity-item">
                    <strong>${activity.action}</strong> - ${activity.description}
                    <br><small>${timeStr}</small>
                </div>`;
            }).join('');
        }
    }
    
    // Update last updated time
    document.getElementById('lastUpdated').textContent = new Date().toLocaleString('en-IN');
}

// Reset Analytics
function resetAnalytics() {
    if (confirm('Are you sure you want to reset ALL analytics data? This cannot be undone!')) {
        localStorage.removeItem('analyticsVisits');
        localStorage.removeItem('analyticsClicks');
        localStorage.removeItem('activityLog');
        
        alert('Analytics data has been reset!');
        refreshStats();
        
        console.log('%c⚠️ ANALYTICS DATA RESET', 'font-size: 16px; font-weight: bold; color: #FF0000;');
    }
}

// Export Analytics
function exportAnalytics() {
    const data = {
        visits: JSON.parse(localStorage.getItem('analyticsVisits') || '{}'),
        clicks: JSON.parse(localStorage.getItem('analyticsClicks') || '{}'),
        activities: JSON.parse(localStorage.getItem('activityLog') || '[]'),
        visitorId: localStorage.getItem('visitorId'),
        firstVisit: localStorage.getItem('firstVisit'),
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'analytics-export-' + new Date().toISOString().split('T')[0] + '.json';
    link.click();
    
    URL.revokeObjectURL(url);
    
    alert('Analytics data exported successfully!');
    console.log('%c📥 ANALYTICS EXPORTED', 'font-size: 16px; font-weight: bold; color: #00FF00;');
}

// Initialize analytics on page load
document.addEventListener('DOMContentLoaded', function() {
    initAnalytics();
});

// Track plan button clicks
document.addEventListener('click', function(e) {
    // Track main plan buttons
    if (e.target.closest('.btn-plan')) {
        const planCard = e.target.closest('.plan-card');
        let planName = 'Unknown';
        
        if (planCard) {
            const badge = planCard.querySelector('.plan-badge');
            if (badge) {
                const text = badge.textContent.trim();
                if (text.includes('सिल्वर') || text.includes('Silver')) planName = 'Silver';
                else if (text.includes('गोल्ड') || text.includes('Gold')) planName = 'Gold';
                else if (text.includes('प्लेटिनम') || text.includes('Platinum')) planName = 'Platinum';
            }
        }
        
        trackPlanClick(planName, e.target.href);
        e.preventDefault();
    }
    
    // Track quick plan clicks
    if (e.target.closest('.quick-plan-item')) {
        const planItem = e.target.closest('.quick-plan-item');
        let planName = 'Unknown';
        let planUrl = '';
        
        if (planItem.onclick) {
            const onclickStr = planItem.onclick.toString();
            if (onclickStr.includes('Kk8bhy')) {
                planName = 'Silver';
                planUrl = 'https://imjo.in/Kk8bhy';
            } else if (onclickStr.includes('2unJyw')) {
                planName = 'Gold';
                planUrl = 'https://imjo.in/2unJyw';
            } else if (onclickStr.includes('3qPwCx')) {
                planName = 'Platinum';
                planUrl = 'https://imjo.in/3qPwCx';
            }
        }
        
        if (planUrl) {
            trackPlanClick(planName, planUrl);
        }
    }
});

// Console message for admin access
console.log('%c🔐 ADMIN ACCESS', 'font-size: 16px; font-weight: bold; color: #FF1493;');
console.log('%cTo open admin panel:', 'font-size: 14px; color: #FFB3D9;');
console.log('%c1. Press Ctrl+Shift+A three times quickly', 'font-size: 12px; color: #FFFFFF;');
console.log('%c2. Or type "admin2025" anywhere on the page', 'font-size: 12px; color: #FFFFFF;');
console.log(' ');

// एडमिन एनालिटिक्स - Admin Analytics (Hidden)
if (localStorage.getItem('adminMode') === 'true') {
    const analytics = {
        totalVisits: localStorage.getItem('totalVisits') || 0,
        planClicks: JSON.parse(localStorage.getItem('planClicks') || '{}')
    };
    console.table(analytics);
}
