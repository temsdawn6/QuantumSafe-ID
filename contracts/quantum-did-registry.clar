;; Quantum DID Registry - Clarity v2

(define-constant ERR-NOT-AUTHORIZED u100)
(define-constant ERR-DID-EXISTS u101)
(define-constant ERR-DID-NOT-FOUND u102)
(define-constant ERR-INVALID-CALLER u103)

(define-data-var admin principal tx-sender)

;; DID structure:
;; - owner: identity creator
;; - pubkey: base64-encoded post-quantum pubkey
;; - active: bool
;; - metadata: (optional) string

(define-map dids (string-utf8 64) 
  { owner: principal, pubkey: (string-utf8 256), active: bool, metadata: (string-utf8 512) })

;; Admin check
(define-private (is-admin) (is-eq tx-sender (var-get admin)))

;; Create a new DID
(define-public (create-did (did string-utf8) (pubkey string-utf8) (metadata string-utf8))
  (begin
    (asserts! (not (map-get? dids did)) (err ERR-DID-EXISTS))
    (map-set dids did {
      owner: tx-sender,
      pubkey: pubkey,
      active: true,
      metadata: metadata
    })
    (ok true)
  )
)

;; Rotate public key
(define-public (rotate-pubkey (did string-utf8) (new-pubkey string-utf8))
  (let ((entry (map-get? dids did)))
    (match entry
      value
        (begin
          (asserts! (is-eq tx-sender (get owner value)) (err ERR-NOT-AUTHORIZED))
          (map-set dids did (merge value { pubkey: new-pubkey }))
          (ok true)
        )
      (err ERR-DID-NOT-FOUND)
    )
  )
)

;; Deactivate a DID
(define-public (deactivate-did (did string-utf8))
  (let ((entry (map-get? dids did)))
    (match entry
      value
        (begin
          (asserts! (is-eq tx-sender (get owner value)) (err ERR-NOT-AUTHORIZED))
          (map-set dids did (merge value { active: false }))
          (ok true)
        )
      (err ERR-DID-NOT-FOUND)
    )
  )
)

;; Update metadata
(define-public (update-metadata (did string-utf8) (new-metadata string-utf8))
  (let ((entry (map-get? dids did)))
    (match entry
      value
        (begin
          (asserts! (is-eq tx-sender (get owner value)) (err ERR-NOT-AUTHORIZED))
          (map-set dids did (merge value { metadata: new-metadata }))
          (ok true)
        )
      (err ERR-DID-NOT-FOUND)
    )
  )
)

;; Read-only: get DID info
(define-read-only (get-did (did string-utf8))
  (match (map-get? dids did)
    some-entry (ok some-entry)
    (err ERR-DID-NOT-FOUND)
  )
)

;; Transfer ownership
(define-public (transfer-did (did string-utf8) (new-owner principal))
  (let ((entry (map-get? dids did)))
    (match entry
      value
        (begin
          (asserts! (is-eq tx-sender (get owner value)) (err ERR-NOT-AUTHORIZED))
          (map-set dids did (merge value { owner: new-owner }))
          (ok true)
        )
      (err ERR-DID-NOT-FOUND)
    )
  )
)

;; Admin: remove DID completely
(define-public (admin-remove-did (did string-utf8))
  (begin
    (asserts! (is-admin) (err ERR-NOT-AUTHORIZED))
    (map-delete dids did)
    (ok true)
  )
)

;; Admin: transfer registry admin
(define-public (transfer-admin (new-admin principal))
  (begin
    (asserts! (is-admin) (err ERR-NOT-AUTHORIZED))
    (var-set admin new-admin)
    (ok true)
  )
)
