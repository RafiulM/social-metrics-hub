flowchart TD
  A[User opens\napplication] --> B{Is user\nauthenticated?}
  B -- Yes --> C[Dashboard Page]
  B -- No --> D{Choose\nSign In or\nSign Up}
  D -- Sign In --> E[Sign In Page]
  D -- Sign Up --> F[Sign Up Page]
  E --> G[Submit credentials\nPOST api auth sign-in]
  F --> H[Submit details\nPOST api auth sign-up]
  G --> I{Auth\nsuccessful?}
  H --> I
  I -- Yes --> C
  I -- No --> J[Show error\nmessage]
  C --> K[Fetch metrics\nGET api metrics]
  K --> L[Display metrics\non dashboard]
  L --> C