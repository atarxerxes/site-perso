# Site Professionnel - Joan Gazel

Site web statique moderne et professionnel présentant mon expérience professionnelle, mes compétences et mes projets.

## 🚀 Fonctionnalités

- ✨ Design moderne et responsive (mobile, tablette, desktop)
- 📱 Navigation fluide avec smooth scroll
- 🎨 Animations élégantes au scroll
- 📧 Formulaire de contact intégré avec EmailJS
- ⚡ Performance optimisée
- 🎯 SEO friendly

## 📁 Structure du projet

```
www/
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── script.js           # JavaScript et interactions
└── README.md           # Documentation
```

## 🛠️ Installation et Lancement

### Méthode 1 : Serveur local avec Python

```bash
# Python 3
python3 -m http.server 8000

# Puis ouvrez http://localhost:8000 dans votre navigateur
```

### Méthode 2 : Serveur local avec Node.js

```bash
# Installer http-server globalement
npm install -g http-server

# Lancer le serveur
http-server -p 8000

# Puis ouvrez http://localhost:8000 dans votre navigateur
```

### Méthode 3 : VS Code Live Server

1. Installer l'extension "Live Server" dans VS Code
2. Clic droit sur `index.html` → "Open with Live Server"

### Méthode 4 : Double-clic

Vous pouvez simplement ouvrir le fichier `index.html` dans votre navigateur, mais certaines fonctionnalités (comme EmailJS) nécessitent un serveur local.

## 📧 Configuration du Formulaire de Contact (EmailJS)

Le formulaire de contact utilise [EmailJS](https://www.emailjs.com/) pour envoyer les emails sans backend.

### Étape 1 : Créer un compte EmailJS

1. Allez sur [https://www.emailjs.com/](https://www.emailjs.com/)
2. Créez un compte gratuit (jusqu'à 200 emails/mois)

### Étape 2 : Configurer votre service email

1. Connectez-vous à EmailJS
2. Allez dans **"Email Services"**
3. Cliquez sur **"Add New Service"**
4. Choisissez votre fournisseur d'email (Gmail, Outlook, etc.)
5. Suivez les instructions pour connecter votre compte
6. Notez votre **Service ID** (exemple : `service_abc123`)

### Étape 3 : Créer un template d'email

1. Allez dans **"Email Templates"**
2. Cliquez sur **"Create New Template"**
3. Configurez votre template avec les variables suivantes :

```
Sujet : Nouveau message de {{name}} - {{subject}}

Message :
De : {{name}}
Email : {{email}}
Sujet : {{subject}}

Message :
{{message}}
```

4. Testez le template et notez votre **Template ID** (exemple : `template_xyz789`)

### Étape 4 : Obtenir votre Public Key

1. Allez dans **"Account"** → **"General"**
2. Copiez votre **Public Key** (exemple : `abcdefghijklmnop`)

### Étape 5 : Configurer le code

Ouvrez le fichier `script.js` et modifiez les lignes suivantes (lignes 2-6) :

```javascript
const EMAILJS_CONFIG = {
    publicKey: 'VOTRE_PUBLIC_KEY',      // Remplacez par votre Public Key
    serviceId: 'VOTRE_SERVICE_ID',      // Remplacez par votre Service ID
    templateId: 'VOTRE_TEMPLATE_ID'     // Remplacez par votre Template ID
};
```

**Exemple :**

```javascript
const EMAILJS_CONFIG = {
    publicKey: 'abcdefghijklmnop',
    serviceId: 'service_abc123',
    templateId: 'template_xyz789'
};
```

### Étape 6 : Tester le formulaire

1. Lancez votre site en local
2. Allez à la section "Contact"
3. Remplissez le formulaire et envoyez un message de test
4. Vérifiez que vous avez bien reçu l'email

## 🎨 Personnalisation

### Couleurs

Les couleurs principales sont définies dans `styles.css` (lignes 8-20). Vous pouvez les modifier selon vos préférences :

```css
:root {
    --primary-color: #2563eb;      /* Couleur principale */
    --primary-dark: #1e40af;       /* Couleur principale foncée */
    --primary-light: #3b82f6;      /* Couleur principale claire */
    --accent-color: #0ea5e9;       /* Couleur d'accent */
    /* ... */
}
```

### Contenu

Modifiez directement le fichier `index.html` pour mettre à jour :
- Le texte de présentation
- Les expériences professionnelles
- Les compétences
- Les projets
- Les certifications

### Polices

Le site utilise la police **Inter** de Google Fonts. Pour changer de police :

1. Allez sur [Google Fonts](https://fonts.google.com/)
2. Choisissez une police
3. Copiez le lien dans `<head>` du fichier `index.html`
4. Modifiez `--font-primary` dans `styles.css`

## 🌐 Déploiement

### Option 1 : GitHub Pages (Gratuit)

1. Créez un repository GitHub
2. Poussez votre code
3. Allez dans Settings → Pages
4. Sélectionnez la branche `main` et le dossier `/` ou `/www`
5. Votre site sera disponible à `https://votre-username.github.io/nom-du-repo/`

### Option 2 : Netlify (Gratuit)

1. Allez sur [Netlify](https://www.netlify.com/)
2. Glissez-déposez le dossier `www` dans Netlify
3. Votre site est en ligne instantanément !

### Option 3 : Vercel (Gratuit)

1. Allez sur [Vercel](https://vercel.com/)
2. Importez votre projet depuis GitHub
3. Déployez en un clic

### Option 4 : Hébergement traditionnel

1. Uploadez les fichiers via FTP sur votre hébergeur
2. Le site sera accessible via votre nom de domaine

## 📱 Responsive Design

Le site est entièrement responsive et s'adapte automatiquement à toutes les tailles d'écran :

- 📱 Mobile : < 480px
- 📱 Tablette : 481px - 768px
- 💻 Desktop : > 768px

## ⚡ Performance

Le site est optimisé pour la performance :
- CSS et JavaScript minifiables
- Animations CSS optimisées
- Lazy loading des images (si ajoutées)
- Aucune dépendance lourde

## 🔒 Sécurité

- Validation côté client pour le formulaire
- Protection contre le spam avec EmailJS
- Pas de données sensibles exposées

## 📝 Maintenance

### Mise à jour du contenu

1. Modifiez `index.html` pour le contenu
2. Modifiez `styles.css` pour le style
3. Testez en local avant de déployer

### Ajout de nouvelles sections

Suivez la structure existante :
- Utilisez les classes CSS définies
- Respectez la structure HTML sémantique
- Ajoutez les animations si nécessaire

## 🐛 Dépannage

### Le formulaire ne fonctionne pas

- Vérifiez que vous avez bien configuré EmailJS dans `script.js`
- Vérifiez que le site est servi via HTTP/HTTPS (pas en `file://`)
- Consultez la console du navigateur pour les erreurs
- Vérifiez votre quota EmailJS (200 emails/mois en gratuit)

### Les animations ne s'affichent pas

- Vérifiez que JavaScript est activé dans votre navigateur
- Testez dans un navigateur moderne (Chrome, Firefox, Safari, Edge)

### Le menu mobile ne fonctionne pas

- Vérifiez que `script.js` est bien chargé
- Vérifiez la console pour les erreurs JavaScript

## 📞 Support

Pour toute question ou assistance, n'hésitez pas à :
- Consulter la documentation EmailJS : [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- Vérifier la compatibilité des navigateurs sur [Can I Use](https://caniuse.com/)

## 📄 Licence

Ce site est un projet personnel. Tous droits réservés.

---

**Développé avec ❤️ par Joan Gazel**
