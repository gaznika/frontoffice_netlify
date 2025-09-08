# Documentation API Backend GazNika

## Base URL
```
https://api.gaznika.com/v1
```

## Format des réponses
Toutes les réponses sont au format JSON avec une structure standard :

```typescript
{
  "success": boolean,
  "data": any,      // Données de la réponse
  "error"?: string,  // Message d'erreur si success = false
  "meta"?: object   // Métadonnées (pagination, etc.)
}
```

## Authentification
Utilisation de JWT dans les en-têtes :
```
Authorization: Bearer <token>
```

---

## 1. Authentification

### POST /auth/register
Création d'un nouveau compte utilisateur

**Requête :**
```typescript
{
  "email": "string, requis, format email",
  "password": "string, requis, min 8 caractères",
  "firstName": "string, requis",
  "lastName": "string, requis",
  "phone": "string, format international",
  "address": "string, requis"
}
```

**Réponse (201) :**
```typescript
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "email": "string",
      "firstName": "string",
      "lastName": "string"
    },
    "token": "string"
  }
}
```

### POST /auth/login
Connexion utilisateur

**Requête :**
```typescript
{
  "email": "string, requis",
  "password": "string, requis"
}
```

**Réponse (200) :**
```typescript
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "email": "string",
      "firstName": "string",
      "lastName": "string"
    },
    "token": "string"
  }
}
```

### POST /auth/logout
Déconnexion

**Réponse (200) :**
```typescript
{
  "success": true
}
```

### GET /auth/me
Récupérer l'utilisateur connecté

**Réponse (200) :**
```typescript
{
  "success": true,
  "data": {
    "id": "string",
    "email": "string",
    "firstName": "string",
    "lastName": "string",
    "phone": "string",
    "address": "string",
    "createdAt": "ISO Date"
  }
}
```

---

## 2. Produits

### GET /products
Liste tous les produits

**Réponse (200) :**
```typescript
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "price": number,
      "features": "string[]",
      "imageUrl": "string",
      "stock": number
    }
  ]
}
```

### GET /products/:id
Détails d'un produit

**Réponse (200) :**
```typescript
{
  "success": true,
  "data": {
    "id": "string",
    "name": "string",
    "description": "string",
    "longDescription": "string",
    "price": number,
    "features": "string[]",
    "specifications": "object",
    "imageUrl": "string",
    "stock": number,
    "createdAt": "ISO Date"
  }
}
```

---

## 3. Commandes

### POST /orders
Créer une commande

**Requête :**
```typescript
{
  "productId": "string, requis",
  "quantity": "number, requis, min: 1",
  "deliveryAddress": "string, optionnel (utilise l'adresse par défaut si non fourni)"
}
```

**Réponse (201) :**
```typescript
{
  "success": true,
  "data": {
    "orderId": "string",
    "status": "pending" | "processing" | "shipped" | "delivered" | "cancelled",
    "total": number,
    "estimatedDelivery": "ISO Date"
  }
}
```

### GET /orders/me
Historique des commandes

**Réponse (200) :**
```typescript
{
  "success": true,
  "data": [
    {
      "id": "string",
      "productId": "string",
      "productName": "string",
      "quantity": number,
      "total": number,
      "status": "string",
      "orderDate": "ISO Date"
    }
  ]
}
```

### GET /orders/:id
Détails d'une commande

**Réponse (200) :**
```typescript
{
  "success": true,
  "data": {
    "id": "string",
    "product": {
      "id": "string",
      "name": "string",
      "price": number,
      "imageUrl": "string"
    },
    "quantity": number,
    "total": number,
    "status": "string",
    "orderDate": "ISO Date",
    "deliveryAddress": "string",
    "trackingNumber": "string | null"
  }
}
```

### POST /orders/:id/cancel
Annuler une commande

**Réponse (200) :**
```typescript
{
  "success": true,
  "message": "Commande annulée avec succès"
}
```

---

## 4. Profil Utilisateur

### PATCH /users/me
Mettre à jour le profil

**Requête :**
```typescript
{
  "firstName": "string, optionnel",
  "lastName": "string, optionnel",
  "phone": "string, optionnel",
  "address": "string, optionnel"
}
```

**Réponse (200) :**
```typescript
{
  "success": true,
  "data": {
    // Données mises à jour
  }
}
```

### PATCH /users/me/password
Changer le mot de passe

**Requête :**
```typescript
{
  "currentPassword": "string, requis",
  "newPassword": "string, requis, min 8 caractères"
}
```

**Réponse (200) :**
```typescript
{
  "success": true,
  "message": "Mot de passe mis à jour"
}
```

---

## 5. Support

### POST /contact
Envoyer un message de contact

**Requête :**
```typescript
{
  "name": "string, requis",
  "email": "string, requis, format email",
  "subject": "string, requis",
  "message": "string, requis, min 10 caractères"
}
```

**Réponse (200) :**
```typescript
{
  "success": true,
  "message": "Message envoyé avec succès"
}
```

---

## Codes d'erreur courants

| Code | Description |
|------|-------------|
| 400 | Requête invalide |
| 401 | Non autorisé |
| 403 | Accès refusé |
| 404 | Ressource non trouvée |
| 409 | Conflit (ex: email déjà utilisé) |
| 429 | Trop de requêtes |
| 500 | Erreur serveur |

---

## Variables d'environnement requises

```env
PORT=3001
NODE_ENV=development
JWT_SECRET=votre_secret_jwt
MONGODB_URI=votre_uri_mongodb
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre@email.com
SMTP_PASS=votre_mot_de_passe
```
