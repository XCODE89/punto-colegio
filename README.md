## npx sequelize-cli migration:generate --name create-users   
    --> crea la migracion vacia
## npx sequelize-cli seed:generate --name seed-roles 
    --> crea un seed vacia
    

## npx sequelize-cli db:migrate
    --> despues de cargada la migracion se ejecuta

## 

## Hacer migraciones          :   npx sequelize-cli db:migrate
## Eliminar migraciones       :   npx sequelize-cli db:migrate:undo:all

## Plantar semilla            :   npx sequelize-cli db:seed:all
## Borrar semillas            :   npx sequelize-cli db:seed:undo:all

```
erDiagram

    %% =====================
    %% CORE — IDENTIDAD
    %% =====================

    users {
        uuid id PK
        string email
        string password_hash
        boolean is_active
        datetime last_login_at
        datetime created_at
        datetime updated_at
        datetime deleted_at
    }

    profiles {
        uuid id PK
        uuid user_id FK
        string first_name
        string last_name
        string phone
        string rut
        datetime created_at
    }

    sessions {
        uuid id PK
        uuid user_id FK
        string refresh_token
        string device
        string ip
        datetime last_used_at
        datetime expires_at
    }

    %% =====================
    %% EDUCACIÓN
    %% =====================

    schools {
        uuid id PK
        string name
        string country_code
        string timezone
        datetime created_at
    }

    courses {
        uuid id PK
        uuid school_id FK
        string name
        int year
        string status
        datetime created_at
        datetime deleted_at
    }

    students {
        uuid id PK
        string first_name
        string last_name
        string rut
        date birthdate
        datetime created_at
        datetime deleted_at
    }

    parent_students {
        uuid id PK
        uuid parent_id FK
        uuid student_id FK
        string relationship
    }

    enrollments {
        uuid id PK
        uuid student_id FK
        uuid course_id FK
        string status
        datetime created_at
    }

    %% =====================
    %% RBAC
    %% =====================

    roles {
        uuid id PK
        string name
        string description
    }

    permissions {
        uuid id PK
        string key
        string description
    }

    role_permissions {
        uuid role_id FK
        uuid permission_id FK
    }

    user_course_roles {
        uuid user_id FK
        uuid course_id FK
        uuid role_id FK
    }

    %% =====================
    %% COMUNICACIÓN
    %% =====================

    announcements {
        uuid id PK
        uuid course_id FK
        string title
        text content
        string priority
        uuid created_by FK
        datetime published_at
    }

    notifications {
        uuid id PK
        uuid user_id FK
        uuid announcement_id FK
        datetime read_at
    }

    %% =====================
    %% FINANZAS
    %% =====================

    payment_requests {
        uuid id PK
        uuid course_id FK
        string title
        text description
        decimal amount
        date due_date
        uuid created_by FK
        string status
    }

    payments {
        uuid id PK
        uuid payment_request_id FK
        uuid parent_id FK
        decimal amount
        string status
        string receipt_url
        datetime paid_at
    }

    %% =====================
    %% DONACIONES / KERMES
    %% =====================

    contribution_requests {
        uuid id PK
        uuid course_id FK
        string title
        text description
        date deadline
    }

    contribution_items {
        uuid id PK
        uuid request_id FK
        string name
        int quantity
    }

    contribution_assignments {
        uuid item_id FK
        uuid parent_id FK
    }

    %% =====================
    %% CONFIGURACIÓN
    %% =====================

    course_settings {
        uuid course_id PK
        string currency
        boolean reminders_enabled
        boolean whatsapp_enabled
        boolean auto_close_payments
    }

    %% =====================
    %% AUDITORÍA
    %% =====================

    audit_logs {
        uuid id PK
        uuid user_id FK
        string action
        string entity
        uuid entity_id
        json before_data
        json after_data
        datetime created_at
    }

    %% =====================
    %% ARCHIVO
    %% =====================

    course_archives {
        uuid course_id PK
        string report_url
        text financial_summary
        datetime exported_at
    }

    %% =====================
    %% MONETIZACIÓN
    %% =====================

    subscriptions {
        uuid id PK
        uuid course_id FK
        string plan
        string status
        datetime started_at
        datetime expires_at
    }

    invoices {
        uuid id PK
        uuid subscription_id FK
        decimal amount
        datetime paid_at
        string status
    }

    %% =====================
    %% SEGURIDAD
    %% =====================

    password_resets {
        uuid id PK
        uuid user_id FK
        string token
        datetime expires_at
        datetime used_at
    }

    %% =====================
    %% RELACIONES
    %% =====================

    users ||--|| profiles : has
    users ||--o{ sessions : creates

    schools ||--o{ courses : owns

    students ||--o{ enrollments : has
    courses ||--o{ enrollments : contains

    users ||--o{ parent_students : parent
    students ||--o{ parent_students : child

    users ||--o{ user_course_roles : assigned
    courses ||--o{ user_course_roles : scoped
    roles ||--o{ user_course_roles : grants

    roles ||--o{ role_permissions : has
    permissions ||--o{ role_permissions : included

    courses ||--o{ announcements : publishes
    users ||--o{ announcements : creates

    users ||--o{ notifications : receives
    announcements ||--o{ notifications : triggers

    courses ||--o{ payment_requests : requests
    users ||--o{ payment_requests : creates

    payment_requests ||--o{ payments : has
    users ||--o{ payments : makes

    courses ||--o{ contribution_requests : organizes
    contribution_requests ||--o{ contribution_items : contains
    contribution_items ||--o{ contribution_assignments : assigned
    users ||--o{ contribution_assignments : contributes

    courses ||--|| course_settings : config
    courses ||--|| course_archives : archives

    users ||--o{ audit_logs : logs

    courses ||--|| subscriptions : has
    subscriptions ||--o{ invoices : generates

    users ||--o{ password_resets : resets  
```