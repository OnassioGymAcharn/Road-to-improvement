const ANSWER_LABELS = ["A", "B", "C", "D"];

const STORAGE_KEYS = {
  accounts: "roadToImprovementAccountsV1",
  currentUser: "roadToImprovementCurrentUserV1"
};

const GAME_DATA = {
  title: "Road to improvement",
  subtitle: "A guide for a better life...",
  categories: [
    {
      id: "inclusion",
      emoji: "🤝",
      title: "Συμπερίληψη",
      shortLabel: "Συμπερίληψη",
      description: "Ισότιμη συμμετοχή, προσβασιμότητα και σεβασμός στη διαφορετικότητα.",
      accent: "#8d5cf6",
      accentSoft: "rgba(141, 92, 246, 0.12)",
      image: "assets/everyone-welcome.jpg",
      imageAlt: "Εικονογράφηση ανθρώπων με διαφορετικά χαρακτηριστικά και δυνατότητες.",
      questions: [
        {
          scenario: `Στην τάξη της Άννας έρχεται ένας νέος μαθητής που χρησιμοποιεί αμαξίδιο. Όταν η τάξη κατεβαίνει στο εργαστήριο, κάποιοι συμμαθητές προχωρούν γρήγορα χωρίς να σκεφτούν αν μπορεί να ακολουθήσει. Η Άννα διστάζει αν πρέπει να παρέμβει.`,
          question: `Ποια είναι η πιο κατάλληλη στάση της Άννας;`,
          answers: [
            `Να περιμένει να ζητήσει βοήθεια ο ίδιος`,
            `Να προτείνει στην ομάδα να κινηθούν όλοι μαζί με τρόπο που να τον συμπεριλαμβάνει`,
            `Να τον βοηθήσει μόνη της χωρίς να μιλήσει στους άλλους`,
            `Να ενημερώσει μόνο τον καθηγητή και να απομακρυνθεί`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Νίκος παρατηρεί ότι ένας συμμαθητής του με δυσκολία στην όραση δεν συμμετέχει στα ομαδικά παιχνίδια στο διάλειμμα. Οι υπόλοιποι μαθητές δεν ξέρουν πώς να τον εντάξουν.`,
          question: `Ποια ενέργεια δείχνει ουσιαστική συμπερίληψη;`,
          answers: [
            `Να συνεχίσουν το παιχνίδι όπως είναι`,
            `Να τον καλέσουν αλλά χωρίς να αλλάξουν κάτι`,
            `Να προσαρμόσουν το παιχνίδι ώστε να μπορεί να συμμετέχει ενεργά`,
            `Να του προτείνουν να κάνει κάτι μόνος του`
          ],
          correctIndex: 2
        },
        {
          scenario: `Σε μια εργασία ομάδας, η Μαρία έχει δυσκολία στην ακοή. Οι συμμαθητές της μιλούν όλοι μαζί, με αποτέλεσμα να χάνει σημαντικές πληροφορίες.`,
          question: `Ποια επιλογή βοηθά περισσότερο τη συνεργασία;`,
          answers: [
            `Να της δώσουν σημειώσεις στο τέλος`,
            `Να μιλούν ένας-ένας και πιο καθαρά κατά τη διάρκεια της συζήτησης`,
            `Να αναλάβει μικρότερο ρόλο`,
            `Να αγνοήσουν το πρόβλημα`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Γιάννης βλέπει ότι ένας μαθητής με μαθησιακές δυσκολίες καθυστερεί να ολοκληρώσει την άσκηση και κάποιοι γελούν.`,
          question: `Ποια στάση προάγει τον σεβασμό;`,
          answers: [
            `Να αγνοήσει τα σχόλια`,
            `Να πει στον μαθητή να βιαστεί`,
            `Να υπερασπιστεί τον συμμαθητή του και να ενθαρρύνει υποστηρικτική συμπεριφορά`,
            `Να γελάσει για να μη ξεχωρίζει`
          ],
          correctIndex: 2
        },
        {
          scenario: `Στην εκδρομή, υπάρχει δραστηριότητα που απαιτεί σκαλοπάτια, και μια μαθήτρια με κινητική δυσκολία φαίνεται αποκλεισμένη.`,
          question: `Ποια είναι η πιο δίκαιη λύση;`,
          answers: [
            `Να συμμετέχουν μόνο όσοι μπορούν`,
            `Να προτείνουν εναλλακτική δραστηριότητα για όλους`,
            `Να μείνει πίσω με έναν καθηγητή`,
            `Να προσπαθήσει να συμμετέχει χωρίς βοήθεια`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Πέτρος παρατηρεί ότι ένας συμμαθητής του με αυτισμό δυσκολεύεται σε θορυβώδεις δραστηριότητες. Οι άλλοι τον θεωρούν «απόμακρο».`,
          question: `Ποια στάση δείχνει κατανόηση;`,
          answers: [
            `Αποδοχή της αποχής ως προσωπική επιλογή`,
            `Επιμονή για συμμετοχή χωρίς αλλαγές`,
            `Προσαρμογή περιβάλλοντος ή δραστηριότητας για περισσότερη άνεση`,
            `Ερμηνεία της στάσης ως έλλειψη ενδιαφέροντος`
          ],
          correctIndex: 2
        },
        {
          scenario: `Σε μια παρουσίαση, μια μαθήτρια με δυσκολία λόγου διστάζει να μιλήσει μπροστά στην τάξη.`,
          question: `Ποια επιλογή ενισχύει την αυτοπεποίθησή της;`,
          answers: [
            `Να παρουσιάσει κάποιος άλλος αντί για εκείνη`,
            `Να της δοθεί χρόνος και υποστήριξη για να εκφραστεί με τον δικό της τρόπο`,
            `Να ακυρωθεί η παρουσίαση`,
            `Να βαθμολογηθεί χωρίς να μιλήσει`
          ],
          correctIndex: 1
        },
        {
          scenario: `Κατά τη διάρκεια ενός παιχνιδιού, ένας μαθητής με αναπηρία αποκλείεται «χωρίς πρόθεση», γιατί οι κανόνες δεν τον ευνοούν.`,
          question: `Ποια είναι η πιο συμπεριληπτική προσέγγιση;`,
          answers: [
            `Να συνεχιστεί το παιχνίδι κανονικά`,
            `Να αλλάξουν οι κανόνες ώστε να μπορούν όλοι να συμμετέχουν ισότιμα`,
            `Να παρακολουθεί απλώς`,
            `Να παίξει μόνο σε ξεχωριστή ομάδα`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Ελένη βλέπει ότι οι συμμαθητές της αποφεύγουν να συνεργαστούν με ένα παιδί με αναπηρία γιατί πιστεύουν ότι θα καθυστερήσουν.`,
          question: `Ποια στάση προωθεί την ισότητα;`,
          answers: [
            `Να επιλέξουν πιο «γρήγορους» μαθητές`,
            `Να δουλέψουν μόνοι τους`,
            `Να μοιράσουν ρόλους ώστε όλοι να συμβάλλουν ουσιαστικά`,
            `Να αφήσουν τον μαθητή εκτός`
          ],
          correctIndex: 2
        },
        {
          scenario: `Σε μια σχολική δραστηριότητα, ο δάσκαλος ζητά εθελοντές, αλλά ένας μαθητής με αναπηρία δεν σηκώνει το χέρι του, παρότι φαίνεται να θέλει να συμμετέχει.`,
          question: `Ποια είναι η πιο ευαίσθητη αντίδραση από έναν συμμαθητή;`,
          answers: [
            `Να τον αγνοήσει`,
            `Να τον πιέσει να συμμετέχει`,
            `Να τον ενθαρρύνει διακριτικά και να τον στηρίξει αν το επιλέξει`,
            `Να απαντήσει αντί για εκείνον`
          ],
          correctIndex: 2
        }
      ]
    },
    {
      id: "environment",
      emoji: "🌿",
      title: "Περιβαλλοντική Συνείδηση",
      shortLabel: "Περιβάλλον",
      description: "Καθημερινές επιλογές για ενέργεια, νερό, μετακινήσεις και λιγότερα απορρίμματα.",
      accent: "#22906d",
      accentSoft: "rgba(34, 144, 109, 0.12)",
      image: "assets/environment.svg",
      imageAlt: "Πράσινη εικονογράφηση για την περιβαλλοντική συνείδηση.",
      questions: [
        {
          scenario: `Ο Μάριος κατεβαίνει στο περίπτερο με το αυτοκίνητο «για δύο λεπτά», αλλά τελικά μένει κολλημένος 15 λεπτά σε κίνηση. Όταν επιστρέφει, συνειδητοποιεί ότι η απόσταση ήταν μόλις 400 μέτρα.`,
          question: `Ποια επιλογή είναι πιο περιβαλλοντικά υπεύθυνη;`,
          answers: [
            `Να συνεχίσει να χρησιμοποιεί το αυτοκίνητο για μικρές αποστάσεις`,
            `Να περπατά όταν η απόσταση είναι μικρή`,
            `Να χρησιμοποιεί το αυτοκίνητο μόνο όταν έχει κίνηση`,
            `Να οδηγεί πιο γρήγορα για να μειώνει τον χρόνο`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Κατερίνα αγοράζει εμφιαλωμένο νερό κάθε μέρα, παρότι έχει φίλτρο στο σπίτι. Όταν βλέπει τον κάδο ανακύκλωσης γεμάτο πλαστικά μπουκάλια, αναρωτιέται αν υπάρχει πιο βιώσιμη λύση.`,
          question: `Ποια επιλογή είναι η πιο κατάλληλη;`,
          answers: [
            `Να συνεχίσει να αγοράζει εμφιαλωμένο νερό αλλά να ανακυκλώνει`,
            `Να χρησιμοποιεί επαναχρησιμοποιούμενο μπουκάλι με φιλτραρισμένο νερό`,
            `Να αγοράζει μεγαλύτερα μπουκάλια για οικονομία`,
            `Να μειώσει την κατανάλωση νερού`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Δημήτρης αφήνει τον υπολογιστή του ανοιχτό όλη νύχτα «γιατί μπορεί να τον χρειαστεί». Το πρωί συνειδητοποιεί ότι δεν τον χρησιμοποίησε καθόλου.`,
          question: `Τι θα έπρεπε να κάνει;`,
          answers: [
            `Να τον αφήνει σε αναμονή`,
            `Να τον κλείνει όταν δεν τον χρειάζεται`,
            `Να μειώνει τη φωτεινότητα της οθόνης`,
            `Να τον χρησιμοποιεί λιγότερο μέσα στη μέρα`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Εύα παραγγέλνει συχνά φαγητό απ’ έξω και κάθε φορά λαμβάνει πλαστικά μαχαιροπίρουνα που δεν χρησιμοποιεί. Έχει ήδη ένα συρτάρι γεμάτο.`,
          question: `Ποια είναι η πιο υπεύθυνη επιλογή;`,
          answers: [
            `Να συνεχίσει να τα δέχεται και να τα αποθηκεύει`,
            `Να ζητά να μη της στέλνουν πλαστικά μαχαιροπίρουνα`,
            `Να τα πετάει αμέσως`,
            `Να παραγγέλνει λιγότερο συχνά`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Πάνος κάνει ντους μεγάλης διάρκειας γιατί τον χαλαρώνει, αλλά έχει αρχίσει να σκέφτεται την κατανάλωση νερού. Αναζητά μια ισορροπία.`,
          question: `Ποια επιλογή είναι πιο βιώσιμη;`,
          answers: [
            `Να συνεχίσει τα ίδια ντους`,
            `Να μειώσει λίγο τη διάρκεια του ντους`,
            `Να κάνει ντους μόνο μέρα παρά μέρα`,
            `Να χρησιμοποιεί περισσότερο ζεστό νερό`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Νίκη αγοράζει συχνά τρόφιμα που τελικά λήγουν και πετιούνται. Μια μέρα, καθώς πετάει ένα ακόμη γιαούρτι, σκέφτεται πόσο συχνά συμβαίνει αυτό.`,
          question: `Ποια επιλογή είναι πιο σωστή;`,
          answers: [
            `Να αγοράζει λιγότερες ποσότητες πιο συχνά`,
            `Να συνεχίσει να αγοράζει τα ίδια`,
            `Να καταψύχει όλα τα τρόφιμα`,
            `Να αγνοεί τις ημερομηνίες λήξης`
          ],
          correctIndex: 0
        },
        {
          scenario: `Ο Στέλιος σκέφτεται να αγοράσει καινούρια ηλεκτρική συσκευή, αν και η παλιά λειτουργεί ακόμη. Η νέα είναι πιο ενεργειακά αποδοτική, αλλά η παραγωγή της έχει ήδη περιβαλλοντικό αποτύπωμα.`,
          question: `Ποια επιλογή είναι πιο ισορροπημένη;`,
          answers: [
            `Να αγοράσει άμεσα τη νέα συσκευή`,
            `Να συνεχίσει να χρησιμοποιεί την παλιά μέχρι να χαλάσει`,
            `Να αγοράσει δύο συσκευές για ασφάλεια`,
            `Να σταματήσει να χρησιμοποιεί συσκευές`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Λουκία πηγαίνει στο σούπερ μάρκετ και ξεχνάει τις επαναχρησιμοποιούμενες τσάντες της. Στο ταμείο πρέπει να αποφασίσει τι θα κάνει.`,
          question: `Ποια είναι η πιο υπεύθυνη επιλογή;`,
          answers: [
            `Να πάρει πλαστικές σακούλες κάθε φορά`,
            `Να αγοράσει επαναχρησιμοποιούμενη τσάντα στο ταμείο`,
            `Να μεταφέρει τα προϊόντα χωρίς σακούλα`,
            `Να αφήσει κάποια προϊόντα πίσω`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Αντώνης εκτυπώνει συχνά έγγραφα «για να τα έχει σε χαρτί», αλλά τα περισσότερα δεν τα ξανακοιτάζει ποτέ. Όταν βλέπει τον σωρό από χαρτιά στο γραφείο του, αρχίζει να προβληματίζεται.`,
          question: `Τι θα ήταν πιο υπεύθυνο;`,
          answers: [
            `Να συνεχίσει να εκτυπώνει τα πάντα`,
            `Να εκτυπώνει μόνο όσα είναι απαραίτητα`,
            `Να αγοράσει περισσότερο χαρτί`,
            `Να πετάει τα χαρτιά πιο συχνά`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Χριστίνα θέλει να πάει διακοπές και εξετάζει διαφορετικούς τρόπους μετακίνησης. Το αεροπλάνο είναι πιο γρήγορο, αλλά έχει μεγαλύτερο περιβαλλοντικό αποτύπωμα και δεν έχει χρονική πίεση.`,
          question: `Ποια επιλογή δείχνει μεγαλύτερη περιβαλλοντική συνείδηση;`,
          answers: [
            `Να επιλέξει το αεροπλάνο για άνεση`,
            `Να επιλέξει εναλλακτικό μέσο με μικρότερο αποτύπωμα, όπως τρένο ή λεωφορείο`,
            `Να αναβάλει το ταξίδι`,
            `Να κάνει περισσότερα ταξίδια μικρής διάρκειας`
          ],
          correctIndex: 1
        }
      ]
    },
    {
      id: "business",
      emoji: "💼",
      title: "Βιώσιμη Επιχειρηματικότητα",
      shortLabel: "Επιχειρηματικότητα",
      description: "Μικρές ιστορίες για επιχειρήσεις που προσπαθούν να γίνουν πιο δίκαιες και πιο βιώσιμες.",
      accent: "#d98b1f",
      accentSoft: "rgba(217, 139, 31, 0.12)",
      image: "assets/business.svg",
      imageAlt: "Εικονογράφηση για τη βιώσιμη επιχειρηματικότητα.",
      questions: [
        {
          scenario: `Η Μαρία άνοιξε ένα juice bar και αποφάσισε να χρησιμοποιεί μόνο επαναχρησιμοποιούμενα ποτήρια. Οι πελάτες όμως συχνά τα ξεχνούσαν στο πάρκο, με αποτέλεσμα η Μαρία να αγοράζει συνεχώς καινούρια. Τώρα αναρωτιέται αν πρέπει να επιστρέψει στα φθηνά πλαστικά.`,
          question: `Ποιο είναι το βασικό δίλημμα της Μαρίας;`,
          answers: [
            `Αν η περιβαλλοντική της επιλογή μπορεί να διατηρηθεί όταν η ανθρώπινη συμπεριφορά δεν την υποστηρίζει`,
            `Αν το κόστος αντικατάστασης των ποτηριών υπερβαίνει το όφελος της βιωσιμότητας`,
            `Αν η επαναχρησιμοποίηση επηρεάζει την ταχύτητα εξυπηρέτησης`,
            `Αν η χρήση διαφορετικών υλικών θα αλλάξει την ταυτότητα του μαγαζιού`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Νίκος αντικατέστησε όλα τα φώτα του μαγαζιού με LED για εξοικονόμηση ενέργειας. Οι πελάτες όμως παραπονέθηκαν ότι το φως τους έκανε να μοιάζουν λίγο πράσινοι στις selfies.`,
          question: `Ποιο είναι το πραγματικό πρόβλημα;`,
          answers: [
            `Η αναντιστοιχία ανάμεσα στην ενεργειακή απόδοση και την αισθητική εμπειρία των πελατών`,
            `Η ανάγκη για πιο συχνή συντήρηση του φωτισμού`,
            `Η αλλαγή στη θερμοκρασία του χώρου`,
            `Η δυσκολία προσαρμογής των προϊόντων στον νέο φωτισμό`
          ],
          correctIndex: 0
        },
        {
          scenario: `Η Άννα βρήκε καλαμάκια από ζάχαρη που είναι 100% βιοδιασπώμενα. Οι πελάτες όμως τα έτρωγαν πριν τελειώσουν το ρόφημα και ζητούσαν δεύτερο.`,
          question: `Ποιο είναι το δίλημμα της Άννας;`,
          answers: [
            `Αν η χρήση ενός οικολογικού υλικού παραμένει βιώσιμη όταν η κατανάλωσή του δεν είναι προβλέψιμη`,
            `Αν πρέπει να αλλάξει τη σύσταση των ροφημάτων`,
            `Αν τα καλαμάκια επηρεάζουν τη θερμοκρασία του ποτού`,
            `Αν χρειάζεται νέο τύπο συσκευασίας`
          ],
          correctIndex: 0
        },
        {
          scenario: `Ο Πέτρος έδωσε πάνινες τσάντες στους πελάτες για να μειώσει τα πλαστικά. Οι πελάτες όμως ζητούσαν καινούρια κάθε φορά «γιατί η παλιά δεν ταιριάζει με το outfit».`,
          question: `Ποιο είναι το βασικό ζήτημα;`,
          answers: [
            `Η μετατροπή ενός επαναχρησιμοποιούμενου αντικειμένου σε αντικείμενο συχνής αντικατάστασης`,
            `Η ανάγκη για μεγαλύτερη ποικιλία χρωμάτων`,
            `Η δυσκολία αποθήκευσης των τσαντών`,
            `Η έλλειψη ενημέρωσης για τα οφέλη της επαναχρησιμοποίησης`
          ],
          correctIndex: 0
        },
        {
          scenario: `Η Σοφία αποφάσισε να χρησιμοποιεί μόνο οργανικά υλικά στο catering της. Οι πελάτες όμως δεν καταλάβαιναν τη διαφορά και θεωρούσαν τις τιμές «υπερβολικές».`,
          question: `Ποιο είναι το κεντρικό δίλημμα;`,
          answers: [
            `Αν η επένδυση σε ποιοτικά υλικά έχει νόημα όταν η αντιληπτή αξία δεν συμβαδίζει με την πραγματική`,
            `Αν πρέπει να αλλάξει το μέγεθος των μερίδων`,
            `Αν χρειάζεται νέο εξοπλισμό`,
            `Αν πρέπει να διαφοροποιήσει το μενού`
          ],
          correctIndex: 0
        },
        {
          scenario: `Ο Γιάννης έβαλε κάδο κομποστοποίησης στο μαγαζί του. Οι πελάτες όμως μπέρδευαν τα σκουπίδια και έριχναν μέσα ό,τι να ’ναι.`,
          question: `Ποιο είναι το πραγματικό εμπόδιο;`,
          answers: [
            `Η δυσκολία των πελατών να εφαρμόσουν μια διαδικασία που απαιτεί προσοχή και συνέπεια`,
            `Η ανάγκη για μεγαλύτερο κάδο`,
            `Η έλλειψη προσωπικού`,
            `Η χαμηλή ποιότητα των οργανικών αποβλήτων`
          ],
          correctIndex: 0
        },
        {
          scenario: `Η Εύα έδωσε έκπτωση σε όσους έρχονται στο μαγαζί με ποδήλατο. Οι πελάτες όμως άρχισαν να παρκάρουν ηλεκτρικά πατίνια και να ζητούν την ίδια έκπτωση.`,
          question: `Ποιο είναι το δίλημμα;`,
          answers: [
            `Αν η έννοια της οικολογικής μετακίνησης μπορεί να οριστεί χωρίς γκρίζες ζώνες`,
            `Αν πρέπει να αυξήσει την έκπτωση`,
            `Αν χρειάζεται ειδικός χώρος στάθμευσης`,
            `Αν πρέπει να αλλάξει το ωράριο`
          ],
          correctIndex: 0
        },
        {
          scenario: `Ο Μάριος γέμισε το μαγαζί του με φυτά για καλύτερη ποιότητα αέρα. Οι πελάτες όμως άρχισαν να τα «υιοθετούν».`,
          question: `Ποιο είναι το βασικό πρόβλημα;`,
          answers: [
            `Η αδυναμία διατήρησης της διακόσμησης όταν τα αντικείμενα θεωρούνται μεταφερόμενα`,
            `Η ανάγκη για πιο ανθεκτικά φυτά`,
            `Η έλλειψη φωτισμού`,
            `Η ανάγκη για συχνό πότισμα`
          ],
          correctIndex: 0
        },
        {
          scenario: `Η Κατερίνα αποφάσισε να χρησιμοποιεί μόνο τοπικά προϊόντα. Οι πελάτες όμως ρωτούσαν γιατί δεν έχει την ξακουστή σοκολάτα από την άλλη άκρη του κόσμου.`,
          question: `Ποιο είναι το δίλημμα;`,
          answers: [
            `Αν η τοπικότητα μπορεί να ανταγωνιστεί τις παγκόσμιες προσδοκίες των πελατών`,
            `Αν πρέπει να αλλάξει προμηθευτές`,
            `Αν πρέπει να μειώσει τις τιμές`,
            `Αν πρέπει να αλλάξει το ωράριο`
          ],
          correctIndex: 0
        },
        {
          scenario: `Ο Θοδωρής έβαλε σταθμό για επαναγέμισμα νερού. Οι πελάτες όμως έρχονταν μόνο για να γεμίσουν τα μπουκάλια τους χωρίς να αγοράζουν τίποτα.`,
          question: `Ποιο είναι το κεντρικό ζήτημα;`,
          answers: [
            `Αν μια δωρεάν υπηρεσία μπορεί να λειτουργήσει χωρίς να μειώνει την εμπορική δραστηριότητα`,
            `Αν χρειάζεται μεγαλύτερος σταθμός`,
            `Αν πρέπει να αλλάξει το είδος των μπουκαλιών`,
            `Αν πρέπει να περιορίσει τις ώρες λειτουργίας`
          ],
          correctIndex: 0
        }
      ]
    },
    {
      id: "wellbeing",
      emoji: "💚",
      title: "Υγεία & Ευεξία",
      shortLabel: "Υγεία & Ευεξία",
      description: "Επιλογές για ύπνο, άσκηση, διατροφή, νερό και διαχείριση άγχους.",
      accent: "#d4547b",
      accentSoft: "rgba(212, 84, 123, 0.12)",
      image: "assets/wellbeing.svg",
      imageAlt: "Εικονογράφηση για την υγεία και την ευεξία.",
      questions: [
        {
          scenario: `Ο Νίκος σκέφτεται αν πρέπει να κόψει εντελώς τον καφέ για να μειώσει το άγχος του ή να τον περιορίσει σταδιακά, καθώς τον βοηθά να παραμένει συγκεντρωμένος στη δουλειά.`,
          question: `Τι είναι πιο ωφέλιμο για τη συνολική του ευεξία;`,
          answers: [
            `Να διακόψει απότομα τον καφέ`,
            `Να τον μειώσει σταδιακά και να παρατηρεί πώς αντιδρά`,
            `Να συνεχίσει να πίνει την ίδια ποσότητα`,
            `Να τον αντικαταστήσει με ενεργειακά ποτά`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Ελένη θέλει να βελτιώσει τη διατροφή της, αλλά δεν ξέρει αν πρέπει να ακολουθήσει αυστηρή δίαιτα ή να κάνει μικρές αλλαγές στις καθημερινές της συνήθειες.`,
          question: `Ποια επιλογή υποστηρίζει πιο βιώσιμη ευεξία;`,
          answers: [
            `Να ξεκινήσει μια πολύ αυστηρή δίαιτα άμεσα`,
            `Να κάνει σταδιακές, ισορροπημένες αλλαγές`,
            `Να αποφεύγει τελείως τους υδατάνθρακες`,
            `Να τρώει λιγότερο ανεξαρτήτως ποιότητας`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Γιώργος νιώθει πόνο στη μέση μετά από πολλές ώρες καθιστικής εργασίας και σκέφτεται αν πρέπει να ξεκουραστεί πλήρως ή να εντάξει ήπια κίνηση.`,
          question: `Τι θα ήταν πιο κατάλληλο;`,
          answers: [
            `Πλήρης ακινησία για αρκετές μέρες`,
            `Ήπια κίνηση και διατάσεις μέσα στη μέρα`,
            `Έντονη γυμναστική για ενδυνάμωση`,
            `Αγνόηση του πόνου`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Άννα δυσκολεύεται να χαλαρώσει το βράδυ και αναρωτιέται αν πρέπει να χρησιμοποιεί το κινητό για να «ξεχνιέται» ή να δημιουργήσει μια ρουτίνα ύπνου χωρίς οθόνες.`,
          question: `Τι είναι πιο βοηθητικό;`,
          answers: [
            `Να χρησιμοποιεί το κινητό μέχρι να νυστάξει`,
            `Να αποφεύγει τις οθόνες πριν τον ύπνο`,
            `Να κοιμάται όποτε νιώθει εξάντληση`,
            `Να βλέπει τηλεόραση για χαλάρωση`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Πέτρος ξεκίνησε γυμναστήριο και σκέφτεται αν πρέπει να γυμνάζεται καθημερινά χωρίς διάλειμμα ή να ενσωματώσει ημέρες ξεκούρασης.`,
          question: `Τι είναι πιο σωστό;`,
          answers: [
            `Καθημερινή έντονη προπόνηση`,
            `Προπόνηση με ημέρες ξεκούρασης`,
            `Μόνο προπόνηση το Σαββατοκύριακο`,
            `Διακοπή όταν νιώθει κόπωση`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Σοφία νιώθει συχνά άγχος και αναρωτιέται αν πρέπει να το αγνοεί για να είναι παραγωγική ή να αφιερώνει λίγο χρόνο σε τεχνικές χαλάρωσης.`,
          question: `Ποια επιλογή είναι πιο ισορροπημένη;`,
          answers: [
            `Να αγνοεί το άγχος`,
            `Να αφιερώνει χρόνο σε χαλάρωση`,
            `Να δουλεύει περισσότερες ώρες`,
            `Να αποφεύγει κάθε ευθύνη`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Δημήτρης θέλει να πίνει περισσότερο νερό, αλλά δεν ξέρει αν πρέπει να το κάνει μόνο όταν διψά ή να το εντάξει συνειδητά στη μέρα του.`,
          question: `Τι είναι καλύτερο;`,
          answers: [
            `Να πίνει μόνο όταν διψά`,
            `Να πίνει τακτικά μέσα στη μέρα`,
            `Να πίνει μεγάλες ποσότητες μόνο το βράδυ`,
            `Να αντικαθιστά το νερό με χυμούς`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Κατερίνα εργάζεται από το σπίτι και σκέφτεται αν πρέπει να κάθεται συνεχόμενα για να τελειώνει γρήγορα ή να κάνει μικρά διαλείμματα κίνησης.`,
          question: `Τι βοηθά περισσότερο;`,
          answers: [
            `Συνεχόμενη εργασία χωρίς διαλείμματα`,
            `Τακτικά μικρά διαλείμματα`,
            `Εργασία μόνο λίγες ώρες`,
            `Διακοπή εργασίας όταν κουράζεται`
          ],
          correctIndex: 1
        },
        {
          scenario: `Ο Αντώνης θέλει να χάσει βάρος γρήγορα και σκέφτεται αν πρέπει να μειώσει δραστικά τις θερμίδες ή να ακολουθήσει πιο ισορροπημένη προσέγγιση.`,
          question: `Τι είναι πιο υγιές;`,
          answers: [
            `Δραστική μείωση θερμίδων`,
            `Σταδιακή και ισορροπημένη προσέγγιση`,
            `Παράλειψη γευμάτων`,
            `Μόνο άσκηση χωρίς αλλαγή διατροφής`
          ],
          correctIndex: 1
        },
        {
          scenario: `Η Μαρία δουλεύει πολλές ώρες και νιώθει συνεχώς κουρασμένη. Έχει μόνο μία ώρα ελεύθερη κάθε μέρα και φοβάται ότι αν επιλέξει λάθος, η υγεία της θα χειροτερεύσει αντί να βελτιωθεί.`,
          question: `Τι πρέπει να κάνει για να υποστηρίξει καλύτερα τη συνολική της ευεξία;`,
          answers: [
            `Να αφιερώσει όλη την ώρα σε έντονη άσκηση, αγνοώντας τον ύπνο`,
            `Να μοιράσει τον χρόνο μεταξύ ελαφριάς άσκησης και επαρκούς ύπνου`,
            `Να κοιμάται περισσότερο και να αποφεύγει πλήρως την άσκηση`,
            `Να συνεχίσει το ίδιο πρόγραμμα χωρίς αλλαγές`
          ],
          correctIndex: 1
        }
      ]
    }
  ]
};

const state = {
  currentUserKey: null,
  currentUser: null,
  currentCategory: null,
  currentQuestions: [],
  currentQuestionIndex: 0,
  score: 0,
  answered: false,
  answerOrder: []
};

const authScreen = document.getElementById("auth-screen");
const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const authFeedback = document.getElementById("auth-feedback");
const showLoginButton = document.getElementById("show-login-button");
const showRegisterButton = document.getElementById("show-register-button");

const categoryGrid = document.getElementById("category-grid");
const currentUserLabel = document.getElementById("current-user-label");
const logoutButton = document.getElementById("logout-button");

const backButton = document.getElementById("back-button");
const categoryImage = document.getElementById("category-image");
const selectedCategoryName = document.getElementById("selected-category-name");
const selectedCategoryDescription = document.getElementById("selected-category-description");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const scoreText = document.getElementById("score-text");
const bestScoreText = document.getElementById("best-score-text");
const questionKicker = document.getElementById("question-kicker");
const scenarioText = document.getElementById("scenario-text");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const feedbackBox = document.getElementById("feedback-box");
const nextButton = document.getElementById("next-button");

const resultImage = document.getElementById("result-image");
const resultTitle = document.getElementById("result-title");
const resultSummary = document.getElementById("result-summary");
const resultBadges = document.getElementById("result-badges");
const retryButton = document.getElementById("retry-button");
const chooseOtherButton = document.getElementById("choose-other-button");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showScreen(screen) {
  [authScreen, homeScreen, quizScreen, resultScreen].forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
}

function normalizeUsername(username) {
  return username.trim().toLowerCase();
}

function getAccounts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.accounts)) || {};
  } catch (error) {
    return {};
  }
}

function saveAccounts(accounts) {
  localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
}

function getCurrentUserRecord() {
  if (!state.currentUserKey) {
    return null;
  }
  const accounts = getAccounts();
  return accounts[state.currentUserKey] || null;
}

async function hashPassword(password) {
  try {
    if (window.crypto?.subtle && window.TextEncoder) {
      const buffer = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
      return Array.from(new Uint8Array(buffer))
        .map((part) => part.toString(16).padStart(2, "0"))
        .join("");
    }
  } catch (error) {
    // fallback below
  }

  let hash = 0;
  for (let index = 0; index < password.length; index += 1) {
    hash = (hash << 5) - hash + password.charCodeAt(index);
    hash |= 0;
  }
  return `fallback-${hash}`;
}

function setAuthMode(mode) {
  const loginMode = mode === "login";
  loginForm.classList.toggle("active", loginMode);
  registerForm.classList.toggle("active", !loginMode);
  showLoginButton.classList.toggle("active", loginMode);
  showRegisterButton.classList.toggle("active", !loginMode);
  showLoginButton.setAttribute("aria-selected", loginMode ? "true" : "false");
  showRegisterButton.setAttribute("aria-selected", loginMode ? "false" : "true");
  clearAuthFeedback();
}

function setAuthFeedback(type, message) {
  authFeedback.className = `feedback-box ${type}`;
  authFeedback.innerHTML = message;
  authFeedback.classList.remove("hidden");
}

function clearAuthFeedback() {
  authFeedback.className = "feedback-box hidden";
  authFeedback.textContent = "";
}

function signIn(userKey) {
  const accounts = getAccounts();
  const record = accounts[userKey];

  if (!record) {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
    state.currentUserKey = null;
    state.currentUser = null;
    showScreen(authScreen);
    return;
  }

  state.currentUserKey = userKey;
  state.currentUser = record;
  localStorage.setItem(STORAGE_KEYS.currentUser, userKey);
  currentUserLabel.textContent = `👤 ${record.displayName}`;
  renderCategoryCards();
  showScreen(homeScreen);
}

function signOut() {
  state.currentUserKey = null;
  state.currentUser = null;
  state.currentCategory = null;
  state.currentQuestions = [];
  localStorage.removeItem(STORAGE_KEYS.currentUser);
  showScreen(authScreen);
  setAuthMode("login");
}

function shuffleArray(input) {
  const copy = [...input];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function prepareQuestions(category) {
  return shuffleArray(category.questions).map((question) => {
    const answers = question.answers.map((answer, index) => ({
      text: answer,
      isCorrect: index === question.correctIndex
    }));

    return {
      ...question,
      answers: shuffleArray(answers)
    };
  });
}

function getBestScore(categoryId) {
  const record = getCurrentUserRecord();
  if (!record) {
    return null;
  }
  return record.scores?.[categoryId] ?? null;
}

function saveBestScore(categoryId, score) {
  if (!state.currentUserKey) {
    return { previousBest: null, isNewBest: false };
  }

  const accounts = getAccounts();
  const record = accounts[state.currentUserKey];
  if (!record) {
    return { previousBest: null, isNewBest: false };
  }

  record.scores = record.scores || {};
  const previousBest = record.scores[categoryId] ?? null;
  const isNewBest = previousBest === null || score > previousBest;

  if (isNewBest) {
    record.scores[categoryId] = score;
    accounts[state.currentUserKey] = record;
    saveAccounts(accounts);
    state.currentUser = record;
  }

  return { previousBest, isNewBest };
}

function formatScore(score, total) {
  return `${score} / ${total}`;
}

function renderCategoryCards() {
  categoryGrid.innerHTML = "";

  GAME_DATA.categories.forEach((category) => {
    const best = getBestScore(category.id);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "category-card";
    card.style.setProperty("--card-accent", category.accent);
    card.style.setProperty("--card-soft", category.accentSoft);

    const imageWrap = document.createElement("div");
    imageWrap.className = "category-card-media";

    const image = document.createElement("img");
    image.src = category.image;
    image.alt = category.imageAlt;
    imageWrap.appendChild(image);

    const badge = document.createElement("span");
    badge.className = "category-card-badge";
    badge.textContent = `${category.emoji} ${category.shortLabel}`;
    imageWrap.appendChild(badge);

    const body = document.createElement("div");
    body.className = "category-card-body";

    const title = document.createElement("h3");
    title.textContent = category.title;

    const description = document.createElement("p");
    description.className = "category-description";
    description.textContent = category.description;

    const metaRow = document.createElement("div");
    metaRow.className = "card-meta-row";
    metaRow.innerHTML = `
      <span class="meta-pill">${category.questions.length} ερωτήσεις</span>
      <span class="meta-pill">λογαριασμός & σκορ</span>
    `;

    const footer = document.createElement("div");
    footer.className = "card-footer";
    footer.innerHTML = `
      <span class="score-pill">${best === null ? "Καλύτερο σκορ: -" : `Καλύτερο σκορ: ${best}/${category.questions.length}`}</span>
      <span class="play-inline">Παίξε τώρα →</span>
    `;

    body.append(title, description, metaRow, footer);
    card.append(imageWrap, body);
    card.addEventListener("click", () => startCategory(category.id));
    categoryGrid.appendChild(card);
  });
}

function applyCategoryTheme(category) {
  document.documentElement.style.setProperty("--theme-accent", category.accent);
  document.documentElement.style.setProperty("--theme-accent-soft", category.accentSoft);
}

function startCategory(categoryId) {
  const category = GAME_DATA.categories.find((item) => item.id === categoryId);
  if (!category) {
    return;
  }

  state.currentCategory = category;
  state.currentQuestions = prepareQuestions(category);
  state.currentQuestionIndex = 0;
  state.score = 0;
  state.answered = false;

  applyCategoryTheme(category);
  selectedCategoryName.textContent = category.title;
  selectedCategoryDescription.textContent = category.description;
  categoryImage.src = category.image;
  categoryImage.alt = category.imageAlt;
  bestScoreText.textContent = getBestScore(category.id) === null ? "-" : formatScore(getBestScore(category.id), category.questions.length);

  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  const question = state.currentQuestions[state.currentQuestionIndex];
  if (!question) {
    showResults();
    return;
  }

  state.answered = false;
  feedbackBox.className = "feedback-box hidden";
  feedbackBox.textContent = "";
  nextButton.classList.add("hidden");

  const progressCurrent = state.currentQuestionIndex + 1;
  progressText.textContent = `${progressCurrent} / ${state.currentQuestions.length}`;
  scoreText.textContent = formatScore(state.score, state.currentQuestions.length);
  progressFill.style.width = `${(progressCurrent - 1) / state.currentQuestions.length * 100}%`;

  if (question.scenario) {
    questionKicker.classList.remove("hidden");
    scenarioText.classList.remove("hidden");
    scenarioText.textContent = question.scenario;
  } else {
    questionKicker.classList.add("hidden");
    scenarioText.classList.add("hidden");
    scenarioText.textContent = "";
  }

  questionText.textContent = question.question;
  answersContainer.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const answerButton = document.createElement("button");
    answerButton.type = "button";
    answerButton.className = "answer-button";
    answerButton.innerHTML = `
      <span class="answer-label">${ANSWER_LABELS[index]}</span>
      <span class="answer-text">${escapeHtml(answer.text)}</span>
    `;

    answerButton.addEventListener("click", () => handleAnswer(index));
    answersContainer.appendChild(answerButton);
  });
}

function handleAnswer(answerIndex) {
  if (state.answered) {
    return;
  }

  state.answered = true;
  const question = state.currentQuestions[state.currentQuestionIndex];
  const answerButtons = [...answersContainer.querySelectorAll(".answer-button")];
  const correctIndex = question.answers.findIndex((answer) => answer.isCorrect);
  const isCorrect = question.answers[answerIndex]?.isCorrect;

  answerButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === correctIndex) {
      button.classList.add("correct");
    }
    if (index === answerIndex && !isCorrect) {
      button.classList.add("wrong");
    }
  });

  if (isCorrect) {
    state.score += 1;
  }

  scoreText.textContent = formatScore(state.score, state.currentQuestions.length);
  progressFill.style.width = `${(state.currentQuestionIndex + 1) / state.currentQuestions.length * 100}%`;

  const correctLabel = ANSWER_LABELS[correctIndex];
  const correctText = question.answers[correctIndex].text;
  const prefix = isCorrect ? "Σωστά!" : "Όχι ακριβώς.";
  const suffix = isCorrect
    ? "Διάλεξες την καλύτερη απάντηση για το συγκεκριμένο δίλημμα."
    : "Η σωστή επιλογή δείχνει τη στάση που ταιριάζει περισσότερο στην ενότητα.";

  feedbackBox.className = `feedback-box ${isCorrect ? "success" : "error"}`;
  feedbackBox.innerHTML = `<strong>${prefix}</strong> Η σωστή απάντηση είναι <strong>${correctLabel}</strong>: ${escapeHtml(correctText)}<br />${escapeHtml(suffix)}`;
  nextButton.classList.remove("hidden");

  if (state.currentQuestionIndex === state.currentQuestions.length - 1) {
    nextButton.textContent = "Δες το αποτέλεσμα";
  } else {
    nextButton.textContent = "Επόμενη ερώτηση";
  }
}

function getResultHeading(score, total) {
  const ratio = score / total;
  if (ratio === 1) {
    return "Άψογα!";
  }
  if (ratio >= 0.8) {
    return "Πολύ δυνατή επίδοση!";
  }
  if (ratio >= 0.6) {
    return "Καλή δουλειά!";
  }
  if (ratio >= 0.4) {
    return "Συνέχισε έτσι!";
  }
  return "Καλή αρχή!";
}

function showResults() {
  const category = state.currentCategory;
  const total = state.currentQuestions.length;
  const { previousBest, isNewBest } = saveBestScore(category.id, state.score);
  const currentBest = getBestScore(category.id);

  resultImage.src = category.image;
  resultImage.alt = category.imageAlt;
  resultTitle.textContent = `${getResultHeading(state.score, total)} ${category.title}`;
  resultSummary.textContent = `Ολοκλήρωσες την ενότητα ${category.title} με σκορ ${state.score}/${total}. ${isNewBest ? "Αυτό είναι το νέο καλύτερό σου σκορ σε αυτή την ενότητα." : previousBest === null ? "Αυτό είναι το πρώτο καταγεγραμμένο σου σκορ." : `Το καλύτερό σου σκορ παραμένει ${currentBest}/${total}.`}`;

  resultBadges.innerHTML = "";
  const badges = [
    `Τελικό σκορ: ${state.score}/${total}`,
    `Ερωτήσεις: ${total}`,
    `Καλύτερο σκορ: ${currentBest}/${total}`
  ];

  if (isNewBest) {
    badges.unshift("Νέο προσωπικό ρεκόρ");
  }

  badges.forEach((text) => {
    const badge = document.createElement("span");
    badge.className = "result-pill";
    badge.textContent = text;
    resultBadges.appendChild(badge);
  });

  renderCategoryCards();
  showScreen(resultScreen);
}

function nextQuestion() {
  if (!state.answered) {
    return;
  }

  state.currentQuestionIndex += 1;
  if (state.currentQuestionIndex >= state.currentQuestions.length) {
    showResults();
    return;
  }
  renderQuestion();
}

function goHome() {
  renderCategoryCards();
  showScreen(homeScreen);
}

showLoginButton.addEventListener("click", () => setAuthMode("login"));
showRegisterButton.addEventListener("click", () => setAuthMode("register"));
logoutButton.addEventListener("click", signOut);
backButton.addEventListener("click", goHome);
nextButton.addEventListener("click", nextQuestion);
retryButton.addEventListener("click", () => state.currentCategory && startCategory(state.currentCategory.id));
chooseOtherButton.addEventListener("click", goHome);

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearAuthFeedback();

  const formData = new FormData(loginForm);
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");
  const userKey = normalizeUsername(username);

  if (!username || !password) {
    setAuthFeedback("error", "Συμπλήρωσε όνομα χρήστη και κωδικό.");
    return;
  }

  const accounts = getAccounts();
  const record = accounts[userKey];
  if (!record) {
    setAuthFeedback("error", "Δεν βρέθηκε αυτός ο λογαριασμός.");
    return;
  }

  const passwordHash = await hashPassword(password);
  if (record.passwordHash !== passwordHash) {
    setAuthFeedback("error", "Ο κωδικός δεν είναι σωστός.");
    return;
  }

  loginForm.reset();
  signIn(userKey);
});

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearAuthFeedback();

  const formData = new FormData(registerForm);
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");
  const userKey = normalizeUsername(username);

  if (username.length < 3) {
    setAuthFeedback("error", "Το όνομα χρήστη πρέπει να έχει τουλάχιστον 3 χαρακτήρες.");
    return;
  }

  if (password.length < 4) {
    setAuthFeedback("error", "Ο κωδικός πρέπει να έχει τουλάχιστον 4 χαρακτήρες.");
    return;
  }

  if (password !== confirmPassword) {
    setAuthFeedback("error", "Οι κωδικοί δεν ταιριάζουν.");
    return;
  }

  const accounts = getAccounts();
  if (accounts[userKey]) {
    setAuthFeedback("error", "Υπάρχει ήδη λογαριασμός με αυτό το όνομα χρήστη.");
    return;
  }

  accounts[userKey] = {
    displayName: username,
    passwordHash: await hashPassword(password),
    scores: {}
  };

  saveAccounts(accounts);
  registerForm.reset();
  setAuthMode("login");
  setAuthFeedback("success", "Ο λογαριασμός δημιουργήθηκε. Μπορείς τώρα να συνδεθείς.");
  document.getElementById("login-username").value = username;
});

(function init() {
  const savedUser = localStorage.getItem(STORAGE_KEYS.currentUser);
  if (savedUser && getAccounts()[savedUser]) {
    signIn(savedUser);
  } else {
    showScreen(authScreen);
    setAuthMode("login");
  }
})();
