// Tipos de la base de datos de Supabase (esquema public).
// Condensado a mano a partir de `generate_typescript_types` el 2026-10-24.
// Si cambia el esquema, regenéralo (supabase gen types typescript) o actualiza esta tabla.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

/** Insert type: every column, with the ones that have a database default made optional. */
type Insertable<Row, WithDefault extends keyof Row> = Omit<Row, WithDefault> & Partial<Pick<Row, WithDefault>>;

type Table<Row, WithDefault extends keyof Row> = {
  Row: Row;
  Insert: Insertable<Row, WithDefault>;
  Update: Partial<Row>;
  Relationships: [];
};

export type ProfileRow = {
  id: string;
  full_name: string;
  username: string | null;
  role: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type StudentRow = {
  profile_id: string;
  level: string;
  skill_coins: number;
  /** Fuente única: pestaña «Familias» de Contabilidad. */
  service_status: "activo" | "en_pausa" | "baja";
  municipality: string;
  /** Calle y número donde se da la clase (lo apunta Coordinación). */
  class_address: string;
  service_status_source: "inicial" | "familias";
  service_status_synced_at: string | null;
  created_at: string;
  updated_at: string;
};

export type StudentMentorRow = { student_id: string; mentor_id: string; assigned_at: string };

export type StudentGuardianRow = {
  student_id: string;
  guardian_id: string;
  relationship: string | null;
  assigned_at: string;
};

export type AppRecordRow = {
  id: string;
  owner_id: string;
  record_type: string;
  record_key: string;
  data: Json;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type NoticeRow = {
  id: string;
  title: string;
  content: string;
  target_student_id: string | null;
  link_url: string | null;
  link_title: string | null;
  attachment_path: string | null;
  created_by: string;
  published_at: string;
  created_at: string;
  updated_at: string;
};

export type DocumentRow = {
  id: string;
  title: string;
  document_type: string;
  target_student_id: string | null;
  storage_path: string;
  file_name: string;
  file_size: number | null;
  requires_acceptance: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type DocumentAcceptanceRow = {
  id: string;
  document_id: string;
  student_id: string;
  accepted_by: string;
  accepted_at: string;
};

export type PaymentRow = {
  id: string;
  student_id: string;
  concept: string;
  amount_cents: number;
  due_date: string | null;
  status: string;
  payment_url: string | null;
  paid_at: string | null;
  external_reference: string | null;
  notes: string | null;
  renewal_id: string | null;
  coverage_start: string | null;
  coverage_end: string | null;
  days_per_week: number | null;
  sessions_included: number | null;
  reported_at: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type FlashcardSetRow = {
  id: string;
  student_id: string;
  created_by: string;
  title: string;
  subject: string;
  source_file_name: string | null;
  source_storage_path: string | null;
  source_mime_type: string | null;
  source_size_bytes: number | null;
  generation_method: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export type FlashcardRow = {
  id: string;
  set_id: string;
  term: string;
  definition: string;
  position: number;
  created_at: string;
  updated_at: string;
};

export type MentorOnboardingRow = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  confidentiality_signed_at: string | null;
  confidentiality_checked_by: string | null;
  certificate_checked_at: string | null;
  certificate_checked_by: string | null;
  profile_id: string | null;
  notes: string;
  archived_at: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type CoordinatorMentorRow = { mentor_id: string; coordinator_id: string; assigned_at: string };

export type SessionLogRow = {
  id: string;
  source_key: string;
  submitted_at: string;
  session_date: string | null;
  mentor_name: string;
  student_name: string;
  respondent_email: string | null;
  mentor_id: string | null;
  student_id: string | null;
  incident: string;
  answers: Json;
  manual_status: "asignado" | "archivado" | null;
  manual_by: string | null;
  manual_at: string | null;
  created_at: string;
  updated_at: string;
};

export type AccessLinkRow = { id: string; profile_id: string; token_hash: string; expires_at: string; used_at: string | null; created_at: string };

export type FamilyIntakeRow = { submission_id: string; student_id: string; created_at: string };

export type PinRequestRow = { id: string; profile_id: string; created_at: string; sent_at: string | null };

export type IncidentReviewRow = { log_id: string; note: string; reviewed_by: string | null; reviewed_at: string };

export type MentorStepRow = {
  mentor_id: string;
  step: "certificado" | "nuestro_equipo" | "llamadas";
  status: "enviado" | "en_revision" | "completado" | "requiere_correccion";
  document_path: string | null;
  holder_name: string;
  submitted_at: string | null;
  reviewed_at: string | null;
  reviewed_by: string | null;
  review_note: string;
  updated_at: string;
};

export type AssignmentOfferRow = {
  id: string;
  offer_code: string;
  mentor_email: string;
  mentor_id: string | null;
  course: string;
  student_profile: string;
  zone: string;
  intensity: string;
  slots: string;
  sent_at: string;
  response_links: Json;
  response: "si" | "ajustar" | "no" | null;
  response_detail: string;
  responded_at: string | null;
  response_source: "correo" | "campus" | null;
  forwarded_at: string | null;
  forward_error: string;
  student_label: string;
  mentor_name: string;
  mentor_phone: string;
  reminder_sent_at: string | null;
  call_requested_at: string | null;
  call_done_at: string | null;
  call_notes: string;
  decision: "seleccionado" | "sustituto" | "no_seleccionado" | null;
  decision_note: string;
  decided_at: string | null;
  decided_by: string | null;
  closed_at: string | null;
  created_at: string;
  updated_at: string;
};

export type AssignmentOfferEventRow = {
  id: string;
  offer_id: string;
  action:
    | "recibida" | "respuesta" | "recordatorio" | "llamada_solicitada" | "llamada_hecha"
    | "seleccionado" | "sustituto" | "no_seleccionado" | "decision_quitada" | "cerrada" | "reabierta";
  detail: string;
  actor_id: string | null;
  created_at: string;
};

export type RewardRow = {
  id: string;
  name: string;
  category: string;
  category_order: number;
  cost: number;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type RewardGoalStatus = "pendiente" | "aprobado" | "rechazado" | "canje_solicitado" | "completado" | "cancelado" | "sustituido";

export type RewardGoalRow = {
  id: string;
  student_id: string;
  reward_id: string;
  reward_name: string;
  reward_category: string;
  cost: number;
  status: RewardGoalStatus;
  replaces_goal_id: string | null;
  family_note: string;
  requested_at: string;
  decided_at: string | null;
  decided_by: string | null;
  redeem_round: number;
  redeem_requested_at: string | null;
  completed_at: string | null;
  completed_by: string | null;
  closed_at: string | null;
  created_at: string;
  updated_at: string;
};

export type SkillcoinMovementRow = {
  id: string;
  student_id: string;
  amount: number;
  reason: string;
  goal_id: string | null;
  created_by: string | null;
  created_at: string;
};

export type SkillcoinCorrectionRow = {
  id: string;
  student_id: string;
  week: string;
  estudios: number;
  compromiso: number;
  organizacion: number;
  bienestar: number;
  previous: Json | null;
  reason: string;
  corrected_by: string | null;
  corrected_role: "mentor" | "admin";
  review_id?: string | null;
  created_at: string;
};

export type NotificationRow = {
  id: string;
  recipient_id: string;
  student_id: string | null;
  goal_id: string | null;
  session_id: string | null;
  request_id: string | null;
  review_id: string | null;
  warning_id: string | null;
  subject_item_id?: string | null;
  kind: "objetivo_pendiente" | "objetivo_aprobado" | "objetivo_rechazado" | "canje_solicitado" | "canje_completado" | "canje_aplazado" | "renovacion" | "informe_progreso" | ClassNotificationKind | SupervisionNotificationKind | "periodo_especial" | "evaluacion_trimestral" | ScheduleNotificationKind | "llamada_familia" | "informacion_familia" | SubjectNotificationKind;
  title: string;
  body: string;
  event_key: string;
  read_at: string | null;
  email_status: "no_aplica" | "pendiente" | "enviado" | "sin_correo";
  email_sent_at: string | null;
  created_at: string;
};

export type SupervisionNotificationKind =
  | "justificacion_solicitada" | "justificacion_respondida" | "justificacion_repregunta" | "justificacion_cerrada"
  | "justificacion_recordatorio" | "justificacion_por_valorar" | "aviso_metodologico" | "aviso_seguimiento"
  | "registro_error" | "registro_error_respuesta"
  | "evidencia_entregada" | "evidencia_aclaracion" | "evidencia_validada" | "evidencia_recordatorio" | "evidencia_revision"
  | "exencion_propuesta" | "exencion_resuelta" | "coordinacion_pendiente";

// Supervisión metodológica (migración 20261109110000): solicitudes de justificación
// de una nota de SkillCoins, sus mensajes y evidencias, y avisos metodológicos.
export type SkillcoinCompetencia = "estudios" | "compromiso" | "organizacion" | "bienestar";
export type SkillcoinReviewStatus = "pendiente_respuesta" | "respondida" | "pendiente_valoracion" | "cerrada";
export type SkillcoinReviewResolution = "adecuada" | "insuficiente" | "necesita_formacion" | "retirada";

export type SkillcoinReviewRow = {
  id: string;
  student_id: string;
  mentor_id: string;
  session_log_id: string | null;
  week: string;
  competencia: SkillcoinCompetencia;
  score_snapshot: number;
  week_scores: Json;
  requested_by: string | null;
  requested_role: "coordinador" | "admin";
  reason_code: "maximo_repetido" | "sin_variacion" | "posible_contradiccion" | "maximo_sin_evolucion" | "otro";
  reason: string;
  question: string;
  due_date: string | null;
  status: SkillcoinReviewStatus;
  status_since: string;
  round: number;
  answered_at: string | null;
  assessment_started_at: string | null;
  assessment_started_by: string | null;
  resolution: SkillcoinReviewResolution | null;
  resolution_note: string;
  resolved_by: string | null;
  resolved_at: string | null;
  created_at: string;
  updated_at: string;
};

export type SkillcoinReviewMessageRow = {
  id: string;
  review_id: string;
  round: number;
  author_id: string | null;
  author_role: "mentor" | "coordinador" | "admin";
  kind: "respuesta" | "repregunta";
  body: string;
  criteria: string;
  created_at: string;
};

export type SkillcoinReviewFileRow = {
  id: string;
  review_id: string;
  message_id: string;
  storage_path: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  uploaded_by: string | null;
  created_at: string;
};

export type MethodologyWarningRow = {
  id: string;
  mentor_id: string;
  review_id: string | null;
  competencia: SkillcoinCompetencia | "general";
  origin: "insuficiente" | "necesita_formacion" | "manual";
  level: 1 | 2 | 3;
  counted_warning_ids: string[];
  criterion: string;
  expected_improvements: string;
  manual_reference: string;
  recommended_action: string;
  status: "pendiente" | "en_revision" | "resuelto";
  meeting_at: string | null;
  meeting_done_at: string | null;
  meeting_note: string;
  assessment_kind: "prueba_conocimientos" | "evaluacion_practica" | null;
  assessment_requested_at: string | null;
  assessment_result: string;
  reinforcement_measures: string;
  assessment_recorded_at: string | null;
  improvement_at: string | null;
  improvement_note: string;
  resolved_at: string | null;
  resolved_by: string | null;
  resolution_note: string;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

/** Historial de supervisión (solo coordinación y administración lo leen). */
// Desempeño de mentores, fase 2a (migración 20261116090000).
export type StudentPlanTool = "ingles" | "lengua" | "tarjetas";
export type StudentPlanToolRow = {
  id: string;
  student_id: string;
  tool: StudentPlanTool;
  active_from: string;
  active_to: string | null;
  set_by: string | null;
  ended_by: string | null;
  created_at: string;
};
export type CalculaloCheckRow = {
  id: string;
  student_id: string;
  mentor_id: string;
  month: string;
  weeks: { week: string; ok: boolean }[];
  weeks_due: number;
  weeks_ok: number;
  mentor_prepared: boolean;
  quality: number | null;
  note: string;
  checked_by: string | null;
  created_at: string;
  updated_at: string;
};
export type LogErrorKind = "alumno_fecha" | "skillcoins" | "campos_vacios" | "contenido" | "otro";
export type LogErrorMarkRow = {
  id: string;
  session_log_id: string;
  mentor_id: string;
  student_id: string | null;
  kind: LogErrorKind;
  comment: string;
  marked_by: string | null;
  marked_at: string;
  due_at: string;
  status: "abierta" | "respondida" | "retirada";
  reply: string;
  replied_at: string | null;
  withdrawn_by: string | null;
  withdrawn_at: string | null;
  withdraw_reason: string;
};

// Desempeño de mentores, fase 2b (migración 20261117090000).
export type MaterialEvidenceKind = "descubrirme" | "mision";
export type MaterialEvidenceStatus = "pendiente" | "entregada" | "validada" | "aclaracion" | "exenta";
/** Compromiso aceptado por el equipo (guía del coordinador). */
export type RoleCommitmentRow = { user_id: string; document: "guia_coordinador"; version: number; accepted_at: string };

export type MaterialEvidenceRow = {
  id: string;
  mentor_id: string;
  student_id: string;
  kind: MaterialEvidenceKind;
  bimester_start: string;
  bimester_end: string;
  due_at: string;
  status: MaterialEvidenceStatus;
  status_since: string;
  submitted_at: string | null;
  clarification_due_at: string | null;
  validated_by: string | null;
  validated_at: string | null;
  exempt_reason: string;
  created_at: string;
};
export type MaterialEvidenceMessageRow = {
  id: string;
  evidence_id: string;
  author_id: string | null;
  author_role: "mentor" | "coordinacion" | "admin" | "sistema";
  kind: "entrega" | "respuesta" | "aclaracion" | "validacion" | "exencion" | "recordatorio" | "sistema";
  body: string;
  sent_at: string | null;
  created_at: string;
};
export type MaterialEvidenceFileRow = {
  id: string;
  evidence_id: string;
  message_id: string;
  storage_path: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  uploaded_by: string | null;
  created_at: string;
  deleted_at: string | null;
};
export type EvidenceExemptionCause = "material_no_disponible" | "ausencia_alumno" | "ausencia_mentor" | "otra";
export type EvidenceExemptionRow = {
  id: string;
  evidence_id: string;
  proposed_by: string | null;
  proposed_role: "mentor" | "coordinacion" | "admin";
  cause: EvidenceExemptionCause;
  note: string;
  status: "propuesta" | "aprobada" | "rechazada";
  decided_by: string | null;
  decided_at: string | null;
  decision_note: string;
  created_at: string;
};
export type ObligationReminderRow = {
  id: number;
  obligation_type: "evidencia" | "aclaracion";
  obligation_id: string;
  evidence_id: string | null;
  step: number;
  recipients: string[];
  sent_at: string;
};

export type SupervisionEventRow = {
  id: string;
  review_id: string | null;
  warning_id: string | null;
  mentor_id: string;
  actor_id: string | null;
  action: string;
  detail: Json;
  created_at: string;
};

// «Registro de sesiones» y «Mis pagos» del mentor (migración 20261109140000).
/** Copia de solo lectura de una fila de la pestaña «Pagos» (la hoja manda). */
export type MentorPayoutRow = {
  id: string;
  sheet_key: string;
  sheet_row: number | null;
  mentor_name: string;
  student_name: string;
  mentor_id: string | null;
  student_id: string | null;
  period_start: string;
  /** «Hasta (no incluido)»: el día en que termina el periodo y se paga. */
  period_end: string;
  sheet_status: string;
  sessions_registered: number;
  extra_cents: number;
  amount_cents: number;
  paid_on: string | null;
  removed_at: string | null;
  synced_at: string;
  created_at: string;
  updated_at: string;
};

export type MentorPayoutHistoryRow = { id: number; payout_id: string; previous: Json; current: Json; changed_at: string };

/** Una sesión registrada por un mentor (función kiru_mentor_sessions). */
export type MentorSessionRow = {
  log_id: string;
  session_date: string;
  submitted_at: string;
  student_id: string | null;
  student_name: string | null;
  family: string | null;
  incident: string;
  answers: Json;
  /** Si es un segundo registro del mismo alumno y día: el registro que cuenta. */
  duplicate_of: string | null;
  class_id: string | null;
  class_kind: "regular" | "recuperacion" | null;
  class_start: string | null;
  class_mentor_id: string | null;
  recovers_date: string | null;
  slot_time: string | null;
  payout_id: string | null;
  first_class_date: string | null;
};

/** Solo se escriben con funciones (RLS sin INSERT/UPDATE/DELETE): estos tipos son de lectura. */
type ReadOnlyTable<Row> = { Row: Row; Insert: never; Update: never; Relationships: [] };

export type ClassNotificationKind =
  | "clase_solicitud" | "clase_decision" | "clase_mas_info" | "recuperacion_propuesta" | "recuperacion_confirmada"
  | "recuperacion_sin_encaje" | "recuperacion_nueva" | "recuperacion_sin_avanzar" | "recuperacion_recordatorio"
  | "recuperacion_fin_periodo" | "registro_aviso" | "clase_incidencia";

export type ClassDelivery = "programada" | "impartida" | "no_impartida" | "anulada";
export type ClassConsumption = "pendiente" | "consumida" | "conservada" | "no_aplica";
export type ClassRecovery = "ninguna" | "pendiente" | "propuesta" | "sin_encaje" | "programada" | "realizada" | "rechazada";
export type ClassCancelCause =
  | "familia_menos_48h" | "familia_con_aviso" | "no_presentado" | "mentor" | "excepcion"
  | "dia_sin_clase_kiru" | "pausa_servicio" | "cambio_horario" | "historico_sin_clasificar";

export type ClassSessionRow = {
  id: string;
  student_id: string;
  mentor_id: string;
  slot_id: string | null;
  kind: "regular" | "recuperacion";
  recovers_session_id: string | null;
  original_start: string;
  scheduled_start: string;
  scheduled_end: string;
  delivery: ClassDelivery;
  consumption: ClassConsumption;
  recovery: ClassRecovery;
  cancel_cause: ClassCancelCause | null;
  cancel_note: string;
  cancelled_at: string | null;
  cancelled_by: string | null;
  recovery_exception_note: string;
  recovery_exception_by: string | null;
  recovery_exception_at: string | null;
  recovery_status_since: string;
  session_log_id: string | null;
  delivered_by: string | null;
  source: "horario" | "recuperacion" | "historico" | "coordinacion";
  created_at: string;
  updated_at: string;
};

export type ClassOption = { start: string; end: string };

export type ClassRequestRow = {
  id: string;
  session_id: string | null;
  session_log_id: string | null;
  mentor_id: string;
  student_id: string | null;
  kind: "cambio" | "cancelacion" | "propuesta_recuperacion" | "aviso_registro";
  requested_by: string;
  requester_role: "mentor" | "padre" | "coordinador" | "admin";
  reason: string;
  reason_code: "cambio_acordado" | "recuperacion" | "sustitucion" | "error_registro" | "otro" | null;
  details: string;
  preferences: string;
  options: Json;
  hours_notice: number | null;
  late: boolean;
  status: "pendiente" | "mas_info" | "contrapropuesta" | "aprobada" | "rechazada" | "retirada" | "elegida" | "sin_encaje" | "gestionado" | "sustituida";
  chosen_option: Json | null;
  decided_by: string | null;
  decided_at: string | null;
  decision_note: string;
  reply: string;
  incident: "ninguna" | "potencial" | "abierta" | "justificada" | "no_justificada" | "mas_info";
  incident_note: string;
  incident_reviewed_by: string | null;
  incident_reviewed_at: string | null;
  created_at: string;
  updated_at: string;
};

export type ClassEventRow = {
  id: number;
  session_id: string | null;
  request_id: string | null;
  actor_id: string | null;
  action: string;
  detail: Json;
  created_at: string;
};

export type FamilyUnavailabilityRow = {
  id: string;
  student_id: string;
  weekday: number;
  start_time: string;
  end_time: string;
  created_by: string | null;
  created_at: string;
  removed_at: string | null;
  removed_by: string | null;
};

export type NoClassDayRow = {
  id: string;
  day: string;
  reason: string;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  cancelled_by: string | null;
  cancelled_at: string | null;
  updated_at: string;
};

export type SheetOutboxRow = {
  id: number;
  target: "sin_clase" | "recuperaciones";
  row_key: string;
  payload: Json;
  status: "pendiente" | "enviado" | "error";
  attempts: number;
  last_error: string;
  claimed_at: string | null;
  sent_at: string | null;
  created_at: string;
  updated_at: string;
};

export type PeriodSessionSummaryRow = {
  payment_id: string;
  student_id: string;
  coverage_start: string;
  coverage_end: string;
  payment_status: string;
  sessions_included: number | null;
  sessions_consumed: number;
  sessions_delivered: number;
  sessions_cancelled_consumed: number;
  recoveries_open: number;
  sessions_scheduled: number;
};

export type FamilyClassRow = Pick<ClassSessionRow, "id" | "student_id" | "kind" | "recovers_session_id" | "original_start" | "scheduled_start" | "scheduled_end" | "delivery" | "consumption" | "recovery" | "cancel_cause" | "recovery_status_since"> & {
  mentor_name: string;
  delivered_by_name: string;
  rescheduled: boolean;
};

export type FamilyClassRequestRow = Pick<ClassRequestRow, "id" | "session_id" | "student_id" | "kind" | "requester_role" | "reason" | "preferences" | "options" | "hours_notice" | "late" | "status" | "chosen_option" | "decision_note" | "reply" | "decided_at" | "created_at"> & {
  requested_by_me: boolean;
};

export type UnlinkedSessionLogRow = {
  id: string;
  session_date: string;
  student_id: string;
  mentor_id: string | null;
  mentor_name: string;
  student_name: string;
  submitted_at: string;
  probable_duplicate: boolean;
};

/** Opción de pago por adelantado (precio total de varios meses con descuento). */
export type PrepayOption = { meses: number; total: number; ahorro: number; pct: number };

export type RenewalRow = {
  id: string;
  student_id: string;
  period_end: string;
  sheet_student: string;
  guardian_email: string;
  mentor_name: string;
  keep_label: string;
  keep_price: number;
  up_label: string | null;
  up_price: number | null;
  down_label: string | null;
  down_price: number | null;
  payment_info: string;
  call_url: string;
  plan: "mantener" | "subir" | "bajar" | "no_renueva" | null;
  plan_source: "correo" | "campus" | null;
  plan_at: string | null;
  plan_by: string | null;
  months: number;
  prepay: { mantener?: PrepayOption[]; subir?: PrepayOption[]; bajar?: PrepayOption[] };
  paid_reported_at: string | null;
  paid_source: "correo" | "campus" | null;
  paid_by: string | null;
  closed_at: string | null;
  campus_seq: number;
  sheet_seq: number;
  created_at: string;
  updated_at: string;
};

/** Autorización expresa de administración para acceder sin incorporación completa. */
export type OnboardingExceptionRow = {
  id: string; mentor_id: string; reason: string; granted_by: string | null; granted_at: string;
  revoked_at: string | null; revoked_by: string | null; revoke_reason: string;
};
// Periodos especiales (migración 20261110160000). Solo servidor (service role).
export type SpecialPeriodRow = {
  id: string; name: string; kind: "navidad" | "semana_santa" | "verano" | "otro"; country: string; region: string;
  starts_on: string; ends_on: string; form_opens_on: string; deadline_on: string; exceptions_until: string; closes_on: string;
  zones: string[]; notes: string; is_active: boolean; created_by: string | null; created_at: string; updated_at: string;
};
export type SpecialPeriodFamilyRow = {
  id: string; period_id: string; student_id: string; choices: Json; accepts_substitute: boolean; extra_sessions: number;
  comments: string; late: boolean; answered_by: string | null; answered_at: string;
};
export type SpecialPeriodMentorRow = {
  id: string; period_id: string; mentor_id: string | null; external_name: string; external_email: string; own_classes: Json;
  wants_to_substitute: boolean; slots: Json; zones: string[]; max_sessions: number; comments: string;
  answered_by: string | null; answered_at: string;
};
export type SpecialPeriodPlanRow = {
  id: string; period_id: string; student_id: string; assignments: Json; amounts: Json; status: "borrador" | "propuesto" | "aprobado";
  notes: string; revision: number; proposed_by: string | null; proposed_at: string | null; approved_by: string | null;
  approved_at: string | null; updated_at: string;
};
export type SpecialPeriodLogRow = {
  id: string; period_id: string | null; student_id: string | null; actor_id: string | null; action: string; details: Json; created_at: string;
};
// Evaluaciones trimestrales (migración 20261112160000). Solo servidor (service role).
export type EvaluationTarget = "familia" | "mentor" | "alumno";
export type EvaluationStatus = "programada" | "abierta" | "completada" | "sin_respuesta" | "cancelada";
export type AcademicStatus = "sin_elegir" | "por_aprobar" | "aprobada";
export type EvaluationRow = {
  id: string; token: string; student_id: string; target: EvaluationTarget; cycle: number; mentor_id: string | null;
  anchor_on: string; due_on: string; original_due_on: string; status: EvaluationStatus;
  opened_at: string | null; opened_on: string | null; completed_at: string | null; completed_by: string | null;
  completed_via: "formulario" | "manual" | "escaneo" | null; submission_id: string | null; answers: Json | null; sheet_exported_at: string | null; late: boolean; steps: string[];
  academic_path: string | null; academic_name: string; academic_by: string | null; academic_status: AcademicStatus;
  academic_reviewed_by: string | null; academic_reviewed_at: string | null;
  scan_paths: string[]; scan_by: string | null; scan_at: string | null; given_by: string; note: string; moved_by: string | null;
  created_at: string; updated_at: string;
};
export type EvaluationStudentRow = {
  student_id: string; family_start_on: string | null; skip_initial: boolean; paused: boolean; updated_by: string | null; updated_at: string;
};
/** Valoración trimestral del mentor por la familia (migración 20261117090000). 1-5; null = «No lo sé». */
export type FamilyOnboardingRow = { student_id: string; token: string; info_skipped_at: string | null; created_at: string; updated_at: string };
export type FamilyInfoRow = {
  id: string; student_id: string | null; student_name: string; email: string; files: Json; answers: Json;
  submission_id: string | null; received_at: string;
};
export type CallStaffRow = { profile_id: string; token: string; zoom_url: string; rules_ack_at: string | null; updated_at: string };
export type CallAvailabilityRow = {
  id: string; kind: "familia" | "equipo"; student_id: string | null; profile_id: string | null; role_label: string; name: string; email: string;
  slots: Json; both_parents_days: number[]; medium: "zoom" | "telefono"; phone: string; commitments: string;
  submission_id: string | null; answers: Json | null; received_at: string; linked_by: string | null; archived_at: string | null;
};
export type CallPlanRow = {
  student_id: string; token: string; start_override: string | null; coordinator_id: string | null; mentor_id: string | null;
  status: "sin_datos" | "sin_hueco" | "confirmada" | "pausada"; weekday: number | null; start_time: string | null;
  mentor_weekday: number | null; mentor_start_time: string | null; medium: "zoom" | "telefono"; both_parents: boolean;
  confirmed_at: string | null; confirmed_via: "auto" | "manual" | null; confirmed_by: string | null; missing: string[]; options: Json;
  form_requested_at: string | null; updated_at: string;
};
export type FamilyCallRow = {
  id: string; student_id: string; week_start: string; week_no: number; with_mentor: boolean; mentor_id: string | null; coordinator_id: string | null;
  scheduled_start: string; medium: "zoom" | "telefono"; moved: boolean; moved_by: string | null;
  status: "programada" | "hecha" | "no_hecha" | "cancelada"; mentor_presence: "estuvo" | "ausente" | "causa_ajena" | null;
  preparacion: number | null; participacion: number | null; comunicacion: number | null; seguimiento: number | null; actitud: number | null;
  rating_average: number | null; comment: string; parents_topics: string; closed_at: string | null; closed_by: string | null;
  steps: string[]; created_at: string; updated_at: string;
};

export type MentorRatingRow = {
  id: string; evaluation_id: string; student_id: string; mentor_id: string;
  puntualidad: number | null; comunicacion: number | null; efectividad: number | null; trato: number | null; profesionalidad: number | null;
  comment: string; average: number | null; created_at: string;
};
export type SettingRow = { key: string; value: Json; updated_at: string };
export type MentorSpecialtyRow = { email: string; specialties: string[]; hours: number; updated_at: string };
/** Avisos de cambio de horario tras subir o bajar la intensidad (campanita + correo). */
export type ScheduleNotificationKind = "horario_elegir" | "horario_confirmar" | "horario_confirmado" | "horario_otro" | "disponibilidad_actualizar"
  | "disponibilidad_confirmar" | "disponibilidad_urgente" | "disponibilidad_falta" | "disponibilidad_enviada";

/** Confirmación de disponibilidad del mentor antes de cada renovación (missed_at = falta). */
export type AvailabilityCheckRow = {
  id: string; mentor_id: string; student_id: string; period_end: string; requested_at: string; confirmed_at: string | null;
  reminders: number; missed_at: string | null; can_raise: boolean | null; family_released_at: string | null; forced: boolean; created_at: string;
};

/** Franja semanal: weekday 1 = lunes; horas «HH:MM». */
export type WeeklySlot = { weekday: number; start: string; end: string };

/** Disponibilidad semanal del mentor para dar clase. */
export type MentorClassAvailabilityRow = {
  mentor_id: string; slots: WeeklySlot[]; notes: string; updated_at: string;
  /** v2 (17/11/2026): ¿sigue con sus clases?, desde dónde sale, transporte, zonas y día extra por alumno que renueva. */
  keeps_classes: boolean | null; keeps_note: string; from_place: string; from_place_weekend: string;
  transport: string[]; zones: string[];
  extra_days: { student_id: string; weekday: number | null; start?: string; end?: string; arrive?: "si" | "justo" | "no" }[];
  submitted_at: string | null;
};

export type ScheduleChangeStatus = "elegir_familia" | "confirmar_mentor" | "confirmado" | "aplicado" | "cancelado";

/** Cambio de horario tras subir o bajar la intensidad en la renovación. */
export type ScheduleChangeRow = {
  id: string;
  student_id: string;
  mentor_id: string | null;
  renewal_id: string | null;
  from_days: number;
  to_days: number;
  effective_from: string;
  status: ScheduleChangeStatus;
  chosen_slots: WeeklySlot[];
  family_note: string;
  mentor_note: string;
  chosen_by: string | null;
  chosen_at: string | null;
  decided_by: string | null;
  decided_at: string | null;
  applied_at: string | null;
  sheet_synced_at: string | null;
  reminded_at: string | null;
  created_at: string;
  updated_at: string;
};

/** Lo que devuelve kiru_horario_ver. */
export type ScheduleChangeView = {
  id: string;
  status: ScheduleChangeStatus;
  from_days: number;
  to_days: number;
  effective_from: string;
  chosen_slots: WeeklySlot[];
  family_note: string;
  mentor_note: string;
  plan: "subir" | "bajar" | null;
  plan_label: string | null;
  plan_price: number | null;
  current_slots: WeeklySlot[];
  student: string | null;
  mentor: string | null;
  mentor_has_availability: boolean;
  options: (WeeklySlot & { current: boolean })[];
};

export type MentorAvailabilityRow = { mentor_id: string; days: string[]; slots: string[]; notes: string; updated_at: string };
export type CoordinationMeetingRow = {
  id: string; coordinator_id: string; scheduled_at: string; duration_minutes: number; zoom_url: string;
  status: "borrador" | "confirmada" | "realizada" | "cancelada"; agenda: string;
  confirmed_at: string | null; held_at: string | null; cancelled_at: string | null; cancel_reason: string;
  report_sent_at: string | null; created_by: string | null; created_at: string; updated_at: string;
};
export type OpportunityRow = {
  id: string; title: string; area: string; description: string; functions: string; requirements: string;
  dedication: string; modality: string; remuneration: string; remuneration_authorized: boolean; positions_count: number | null; deadline: string | null;
  status: "borrador" | "publicada" | "cerrada" | "completada"; published_at: string | null; closed_at: string | null;
  created_by: string | null; updated_by: string | null; created_at: string; updated_at: string;
};
export type OpportunityApplicationRow = {
  id: string; opportunity_id: string; mentor_id: string; motivation: string;
  status: "enviada" | "en_revision" | "entrevista" | "aceptada" | "no_seleccionada";
  submitted_at: string; status_changed_at: string; status_changed_by: string | null;
};
export type OpportunityRecommendationRow = { id: string; opportunity_id: string; mentor_id: string; coordinator_id: string; note: string; created_at: string };

export type FamilyProgressReportRow = {
  id: string; student_id: string; period_start: string; period_end: string; due_date: string;
  status: "borrador" | "publicado"; content: Json; created_by: string; updated_by: string;
  published_by: string | null; published_at: string | null; created_at: string; updated_at: string;
};

type Timestamps = "created_at" | "updated_at";

/** Una semana terminada en la que un alumno tuvo clase con un mentor y no tiene SkillCoins. */
export type MissingScWeekRow = {
  week: string; student_id: string; student_name: string; mentor_id: string | null; mentor_name: string;
  sessions: number; session_dates: string[]; respondent_email: string | null;
};

export type SessionScheduleMismatchRow = {
  session_date: string;
  student_id: string;
  student_name: string;
  mentor_id: string;
  mentor_name: string;
  session_weekday: number;
  scheduled_weekdays: number[];
};

export type FamilySessionHistoryRow = {
  id: string;
  student_id: string;
  session_date: string | null;
  mentor_name: string;
  topic: string;
};

export type ScheduleSlotRow = {
  id: string;
  student_id: string;
  mentor_id: string;
  weekday: number;
  start_time: string;
  end_time: string;
  time_zone: string;
  is_active: boolean;
  source: "campus" | "sheet_import";
  created_at: string;
  updated_at: string;
};

export type Database = {
  public: {
    Tables: {
      profiles: Table<ProfileRow, Timestamps | "role" | "is_active" | "username">;
      students: Table<StudentRow, Timestamps | "level" | "skill_coins" | "service_status" | "municipality" | "class_address" | "service_status_source" | "service_status_synced_at">;
      student_mentors: Table<StudentMentorRow, "assigned_at">;
      student_guardians: Table<StudentGuardianRow, "assigned_at" | "relationship">;
      kiru_app_records: Table<AppRecordRow, Timestamps | "id" | "data" | "created_by">;
      kiru_notices: Table<NoticeRow, Timestamps | "id" | "published_at" | "target_student_id" | "link_url" | "link_title" | "attachment_path">;
      kiru_documents: Table<DocumentRow, Timestamps | "id" | "document_type" | "target_student_id" | "file_size" | "requires_acceptance">;
      kiru_document_acceptances: Table<DocumentAcceptanceRow, "id" | "accepted_at">;
      kiru_payments: Table<PaymentRow, Timestamps | "id" | "due_date" | "status" | "payment_url" | "paid_at" | "external_reference" | "notes" | "renewal_id" | "coverage_start" | "coverage_end" | "days_per_week" | "sessions_included" | "reported_at">;
      kiru_flashcard_sets: Table<FlashcardSetRow, Timestamps | "id" | "subject" | "source_file_name" | "source_storage_path" | "source_mime_type" | "source_size_bytes" | "generation_method" | "status">;
      kiru_flashcards: Table<FlashcardRow, Timestamps | "id" | "position">;
      kiru_coordinator_mentors: Table<CoordinatorMentorRow, "assigned_at">;
      kiru_student_schedule_slots: Table<ScheduleSlotRow, "id" | "time_zone" | "is_active" | "source" | "created_at" | "updated_at">;
      kiru_session_logs: Table<SessionLogRow, Timestamps | "id" | "session_date" | "mentor_name" | "student_name" | "respondent_email" | "mentor_id" | "student_id" | "incident" | "answers" | "manual_status" | "manual_by" | "manual_at">;
      kiru_incident_reviews: Table<IncidentReviewRow, "note" | "reviewed_by" | "reviewed_at">;
      kiru_mentor_onboarding: Table<MentorOnboardingRow, Timestamps | "id" | "phone" | "confidentiality_signed_at" | "confidentiality_checked_by" | "certificate_checked_at" | "certificate_checked_by" | "profile_id" | "notes" | "archived_at" | "created_by">;
      kiru_access_links: Table<AccessLinkRow, "id" | "used_at" | "created_at">;
      kiru_pin_requests: Table<PinRequestRow, "id" | "created_at" | "sent_at">;
      kiru_family_intakes: Table<FamilyIntakeRow, "created_at">;
      kiru_mentor_steps: Table<MentorStepRow, "document_path" | "holder_name" | "submitted_at" | "reviewed_at" | "reviewed_by" | "review_note" | "updated_at">;
      kiru_rewards: Table<RewardRow, Timestamps | "category_order" | "sort_order" | "is_active">;
      kiru_reward_goals: Table<RewardGoalRow, Timestamps | "id" | "status" | "replaces_goal_id" | "family_note" | "requested_at" | "decided_at" | "decided_by" | "redeem_round" | "redeem_requested_at" | "completed_at" | "completed_by" | "closed_at">;
      kiru_skillcoin_movements: Table<SkillcoinMovementRow, "id" | "goal_id" | "created_by" | "created_at">;
      kiru_skillcoin_corrections: Table<SkillcoinCorrectionRow, "id" | "previous" | "reason" | "corrected_by" | "created_at">;
      kiru_notifications: Table<NotificationRow, "id" | "student_id" | "goal_id" | "review_id" | "warning_id" | "body" | "read_at" | "email_status" | "email_sent_at" | "created_at">;
      kiru_family_progress_reports: Table<FamilyProgressReportRow, "id" | "status" | "content" | "published_by" | "published_at" | "created_at" | "updated_at">;
      kiru_mentor_class_availability: Table<MentorClassAvailabilityRow, "slots" | "notes" | "updated_at" | "keeps_classes" | "keeps_note" | "from_place" | "from_place_weekend" | "transport" | "zones" | "extra_days" | "submitted_at">;
      kiru_schedule_changes: ReadOnlyTable<ScheduleChangeRow>;
      kiru_availability_checks: ReadOnlyTable<AvailabilityCheckRow>;
      kiru_renewals: Table<RenewalRow, Timestamps | "id" | "mentor_name" | "up_label" | "up_price" | "down_label" | "down_price" | "payment_info" | "call_url" | "plan" | "plan_source" | "plan_at" | "plan_by" | "months" | "prepay" | "paid_reported_at" | "paid_source" | "paid_by" | "closed_at" | "campus_seq" | "sheet_seq">;
      kiru_assignment_offers: Table<AssignmentOfferRow, Timestamps | "id" | "mentor_id" | "course" | "student_profile" | "zone" | "intensity" | "slots" | "sent_at" | "response_links" | "response" | "response_detail" | "responded_at" | "response_source" | "forwarded_at" | "forward_error" | "student_label" | "mentor_name" | "mentor_phone" | "reminder_sent_at" | "call_requested_at" | "call_done_at" | "call_notes" | "decision" | "decision_note" | "decided_at" | "decided_by" | "closed_at">;
      kiru_assignment_offer_events: Table<AssignmentOfferEventRow, "id" | "detail" | "actor_id" | "created_at">;
      kiru_onboarding_exceptions: Table<OnboardingExceptionRow, "id" | "granted_by" | "granted_at" | "revoked_at" | "revoked_by" | "revoke_reason">;
      kiru_mentor_availability: Table<MentorAvailabilityRow, "days" | "slots" | "notes" | "updated_at">;
      kiru_mentor_specialties: Table<MentorSpecialtyRow, "specialties" | "hours" | "updated_at">;
      kiru_coordination_meetings: Table<CoordinationMeetingRow, Timestamps | "id" | "duration_minutes" | "zoom_url" | "status" | "agenda" | "confirmed_at" | "held_at" | "cancelled_at" | "cancel_reason" | "report_sent_at" | "created_by">;
      kiru_opportunities: Table<OpportunityRow, Timestamps | "id" | "description" | "functions" | "requirements" | "dedication" | "modality" | "remuneration" | "remuneration_authorized" | "positions_count" | "deadline" | "status" | "published_at" | "closed_at" | "created_by" | "updated_by">;
      kiru_opportunity_applications: Table<OpportunityApplicationRow, "id" | "motivation" | "status" | "submitted_at" | "status_changed_at" | "status_changed_by">;
      kiru_opportunity_recommendations: Table<OpportunityRecommendationRow, "id" | "created_at">;
      kiru_class_sessions: Table<ClassSessionRow, Timestamps | "id" | "slot_id" | "kind" | "recovers_session_id" | "delivery" | "consumption" | "recovery" | "cancel_cause" | "cancel_note" | "cancelled_at" | "cancelled_by" | "recovery_exception_note" | "recovery_exception_by" | "recovery_exception_at" | "recovery_status_since" | "session_log_id" | "delivered_by" | "source">;
      kiru_class_requests: Table<ClassRequestRow, Timestamps | "id" | "session_id" | "session_log_id" | "student_id" | "reason" | "reason_code" | "details" | "preferences" | "options" | "hours_notice" | "late" | "status" | "chosen_option" | "decided_by" | "decided_at" | "decision_note" | "reply" | "incident" | "incident_note" | "incident_reviewed_by" | "incident_reviewed_at">;
      kiru_class_events: Table<ClassEventRow, "id" | "session_id" | "request_id" | "actor_id" | "detail" | "created_at">;
      kiru_no_class_days: Table<NoClassDayRow, Timestamps | "id" | "is_active" | "created_by" | "cancelled_by" | "cancelled_at">;
      kiru_family_unavailability: Table<FamilyUnavailabilityRow, "id" | "created_at" | "created_by" | "removed_at" | "removed_by">;
      kiru_skillcoin_reviews: ReadOnlyTable<SkillcoinReviewRow>;
      kiru_skillcoin_review_messages: ReadOnlyTable<SkillcoinReviewMessageRow>;
      kiru_skillcoin_review_files: ReadOnlyTable<SkillcoinReviewFileRow>;
      kiru_methodology_warnings: ReadOnlyTable<MethodologyWarningRow>;
      kiru_mentor_payouts: ReadOnlyTable<MentorPayoutRow>;
      kiru_mentor_payout_history: ReadOnlyTable<MentorPayoutHistoryRow>;
      kiru_supervision_events: ReadOnlyTable<SupervisionEventRow>;
      kiru_student_plan_tools: ReadOnlyTable<StudentPlanToolRow>;
      kiru_calculalo_checks: ReadOnlyTable<CalculaloCheckRow>;
      kiru_log_error_marks: ReadOnlyTable<LogErrorMarkRow>;
      kiru_material_evidence: ReadOnlyTable<MaterialEvidenceRow>;
      kiru_role_commitments: ReadOnlyTable<RoleCommitmentRow>;
      kiru_material_evidence_messages: ReadOnlyTable<MaterialEvidenceMessageRow>;
      kiru_material_evidence_files: ReadOnlyTable<MaterialEvidenceFileRow>;
      kiru_evidence_exemptions: ReadOnlyTable<EvidenceExemptionRow>;
      kiru_obligation_reminders: ReadOnlyTable<ObligationReminderRow>;
      kiru_special_periods: Table<SpecialPeriodRow, "id" | "kind" | "country" | "region" | "zones" | "notes" | "is_active" | "created_by" | "created_at" | "updated_at">;
      kiru_special_period_family: Table<SpecialPeriodFamilyRow, "id" | "choices" | "accepts_substitute" | "extra_sessions" | "comments" | "late" | "answered_by" | "answered_at">;
      kiru_special_period_mentors: Table<SpecialPeriodMentorRow, "id" | "mentor_id" | "external_name" | "external_email" | "own_classes" | "wants_to_substitute" | "slots" | "zones" | "max_sessions" | "comments" | "answered_by" | "answered_at">;
      kiru_special_period_plans: Table<SpecialPeriodPlanRow, "id" | "assignments" | "amounts" | "status" | "notes" | "revision" | "proposed_by" | "proposed_at" | "approved_by" | "approved_at" | "updated_at">;
      kiru_special_period_log: Table<SpecialPeriodLogRow, "id" | "period_id" | "student_id" | "actor_id" | "details" | "created_at">;
      kiru_evaluations: Table<EvaluationRow, "id" | "token" | "mentor_id" | "status" | "opened_at" | "opened_on" | "completed_at" | "completed_by" | "completed_via" | "submission_id" | "answers" | "sheet_exported_at" | "late" | "steps" | "academic_path" | "academic_name" | "academic_by" | "academic_status" | "academic_reviewed_by" | "academic_reviewed_at" | "scan_paths" | "scan_by" | "scan_at" | "given_by" | "note" | "moved_by" | "created_at" | "updated_at">;
      kiru_evaluation_students: Table<EvaluationStudentRow, "family_start_on" | "skip_initial" | "paused" | "updated_by" | "updated_at">;
      kiru_mentor_ratings: Table<MentorRatingRow, "id" | "puntualidad" | "comunicacion" | "efectividad" | "trato" | "profesionalidad" | "comment" | "average" | "created_at">;
      kiru_call_staff: Table<CallStaffRow, "token" | "zoom_url" | "rules_ack_at" | "updated_at">;
      kiru_call_availability: Table<CallAvailabilityRow, "id" | "student_id" | "profile_id" | "role_label" | "name" | "email" | "slots" | "both_parents_days" | "medium" | "phone" | "commitments" | "submission_id" | "answers" | "received_at" | "linked_by" | "archived_at">;
      kiru_call_plans: Table<CallPlanRow, "token" | "start_override" | "coordinator_id" | "mentor_id" | "status" | "weekday" | "start_time" | "mentor_weekday" | "mentor_start_time" | "medium" | "both_parents" | "confirmed_at" | "confirmed_via" | "confirmed_by" | "missing" | "options" | "form_requested_at" | "updated_at">;
      kiru_family_calls: Table<FamilyCallRow, "id" | "mentor_id" | "coordinator_id" | "medium" | "moved" | "moved_by" | "status" | "mentor_presence" | "preparacion" | "participacion" | "comunicacion" | "seguimiento" | "actitud" | "rating_average" | "comment" | "parents_topics" | "closed_at" | "closed_by" | "steps" | "created_at" | "updated_at">;
      kiru_family_onboarding: Table<FamilyOnboardingRow, "token" | "info_skipped_at" | "created_at" | "updated_at">;
      kiru_family_info: Table<FamilyInfoRow, "id" | "student_id" | "student_name" | "email" | "files" | "answers" | "submission_id" | "received_at">;
      kiru_settings: Table<SettingRow, "updated_at">;
      kiru_subjects: Table<SubjectRow, "id" | "code" | "description" | "owner_mentor_id" | "country" | "course_level" | "sort_order" | "archived_at" | "created_by" | "created_at" | "updated_at">;
      kiru_student_subjects: Table<StudentSubjectRow, "added_by" | "created_at">;
      kiru_subject_items: Table<SubjectItemRow, "id" | "author_id" | "body" | "url" | "due_at" | "time_zone" | "requires_file" | "batch_id" | "seen_at" | "reviewed_at" | "reviewed_by" | "feedback" | "archived_at" | "legacy_record_id" | "created_at" | "updated_at">;
      kiru_subject_submissions: Table<SubjectSubmissionRow, "id" | "answer" | "comment" | "submitted_at" | "due_at_snapshot" | "late">;
      kiru_subject_files: Table<SubjectFileRow, "id" | "created_at" | "deleted_at" | "deleted_reason">;
      kiru_sheet_outbox: Table<SheetOutboxRow, Timestamps | "id" | "status" | "attempts" | "last_error" | "claimed_at" | "sent_at">;
    };
    Views: {
      kiru_family_session_history: { Row: FamilySessionHistoryRow; Relationships: [] };
      kiru_period_session_summary: { Row: PeriodSessionSummaryRow; Relationships: [] };
      kiru_family_classes: { Row: FamilyClassRow; Relationships: [] };
      kiru_family_class_requests: { Row: FamilyClassRequestRow; Relationships: [] };
      kiru_unlinked_session_logs: { Row: UnlinkedSessionLogRow; Relationships: [] };
      kiru_subject_items_status: { Row: SubjectItemStatusRow; Relationships: [] };
    };
    Functions: {
      kiru_skillcoin_summary: { Args: { p_student: string }; Returns: Json };
      kiru_skillcoin_correct_week: {
        Args: { p_student: string; p_week: string; p_estudios: number; p_compromiso: number; p_organizacion: number; p_bienestar: number; p_reason?: string };
        Returns: Json;
      };
      kiru_skillcoin_refresh: { Args: { p_student: string }; Returns: undefined };
      kiru_reward_choose: { Args: { p_reward_id: string }; Returns: string };
      kiru_reward_cancel: { Args: { p_goal: string }; Returns: undefined };
      kiru_reward_request_redeem: { Args: { p_goal: string }; Returns: undefined };
      kiru_reward_decide: { Args: { p_goal: string; p_approve: boolean; p_note?: string }; Returns: undefined };
      kiru_reward_resolve_redeem: { Args: { p_goal: string; p_confirm: boolean; p_note?: string }; Returns: undefined };
      kiru_notifications_mark_read: { Args: { p_ids?: string[] }; Returns: undefined };
      kiru_renewal_choose: { Args: { p_id: string; p_plan: string }; Returns: Json };
      kiru_renewal_choose_months: { Args: { p_id: string; p_plan: string; p_months: number }; Returns: Json };
      kiru_renewal_report_paid: { Args: { p_id: string }; Returns: Json };
      kiru_renewal_publish: { Args: { p_data: Json }; Returns: Json };
      kiru_renewal_from_email: { Args: { p_email: string; p_student: string; p_period_end: string; p_action: string }; Returns: Json };
      kiru_renewal_from_email_months: { Args: { p_email: string; p_student: string; p_period_end: string; p_action: string; p_months: number }; Returns: Json };
      kiru_renewal_sync: { Args: { p_families: Json }; Returns: Json };
      kiru_renewal_ack: { Args: { p_items: Json }; Returns: number };
      kiru_disponibilidad_guardar: { Args: { p_slots: Json; p_notes?: string; p_mentor?: string }; Returns: Json };
      kiru_disponibilidad_sigue_igual: { Args: Record<string, never>; Returns: Json };
      kiru_disponibilidad_enviar: { Args: { p: Json; p_mentor?: string }; Returns: Json };
      kiru_zonas_mentores: { Args: Record<string, never>; Returns: Json };
      kiru_zonas_mentores_guardar: { Args: { p_zones: string[] }; Returns: Json };
      kiru_alumno_direccion: { Args: { p_student: string; p_address: string }; Returns: Json };
      kiru_renovacion_preparar: { Args: { p_email: string; p_student: string; p_period_end: string; p_today?: string; p_enviar?: boolean }; Returns: Json };
      kiru_horario_ver: { Args: { p_change: string }; Returns: Json };
      kiru_horario_elegir: { Args: { p_change: string; p_slots: Json; p_note?: string }; Returns: Json };
      kiru_horario_decidir: { Args: { p_change: string; p_ok: boolean; p_note?: string }; Returns: Json };
      kiru_horario_cancelar: { Args: { p_change: string }; Returns: Json };
      kiru_horarios_aplicar: { Args: Record<string, never>; Returns: number };
      kiru_horarios_tarea_diaria: { Args: Record<string, never>; Returns: Json };
      kiru_horarios_para_hoja: { Args: Record<string, never>; Returns: Json };
      kiru_horarios_hoja_ok: { Args: { p_ids: string[] }; Returns: number };
      kiru_mentor_growth_access: { Args: { p_mentor: string }; Returns: { onboarding_complete: boolean; exception_active: boolean }[] };
      kiru_missing_sc_weeks: {
        Args: { p_weeks?: number };
        Returns: MissingScWeekRow[];
      };
      kiru_evaluaciones_tarea_diaria: { Args: { p_today?: string }; Returns: Json };
      kiru_session_schedule_mismatches: {
        Args: { p_days?: number };
        Returns: SessionScheduleMismatchRow[];
      };
    } & ClassFunctions & SupervisionFunctions & MentorPayFunctions & PerformanceFunctions & SubjectFunctions;
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

/** Funciones de clases con fecha (todas reciben p_actor: quien actúa, comprobado en el servidor). */
type ClassFunctions = {
  kiru_clases_generar: { Args: { p_from?: string; p_until?: string }; Returns: Json };
  kiru_clases_solicitar: { Args: { p_actor: string; p_session: string; p_kind: string; p_reason: string; p_options?: Json; p_details?: string; p_preferences?: string }; Returns: Json };
  kiru_clases_decidir: { Args: { p_actor: string; p_request: string; p_decision: string; p_note?: string; p_option?: number; p_options?: Json }; Returns: Json };
  kiru_clases_responder: { Args: { p_actor: string; p_request: string; p_action: string; p_reply?: string; p_option?: number }; Returns: Json };
  kiru_recuperaciones_proponer: { Args: { p_actor: string; p_session: string; p_options: Json; p_note?: string }; Returns: Json };
  kiru_recuperaciones_contraproponer: { Args: { p_actor: string; p_request: string; p_options: Json; p_note?: string }; Returns: Json };
  kiru_recuperaciones_elegir: { Args: { p_actor: string; p_request: string; p_option: number | null; p_note?: string }; Returns: Json };
  kiru_recuperaciones_gestionar: { Args: { p_actor: string; p_session: string; p_action: string; p_note?: string }; Returns: Json };
  kiru_clases_registrar_cancelacion: { Args: { p_actor: string; p_session: string; p_cause: string; p_note: string }; Returns: Json };
  kiru_registros_avisar: { Args: { p_actor: string; p_log: string; p_reason_code: string; p_reason?: string }; Returns: Json };
  kiru_registros_gestionar_aviso: { Args: { p_actor: string; p_request: string; p_action: string; p_note?: string; p_session?: string }; Returns: Json };
  kiru_registros_responder_aviso: { Args: { p_actor: string; p_request: string; p_reply: string }; Returns: Json };
  kiru_incidencias_revisar: { Args: { p_actor: string; p_request: string; p_verdict: string; p_note?: string }; Returns: Json };
  kiru_familia_no_disponible_guardar: { Args: { p_actor: string; p_student: string; p_slots: Json }; Returns: Json };
  kiru_dias_sin_clase_guardar: { Args: { p_actor: string; p_day: string; p_reason: string; p_active?: boolean }; Returns: Json };
  kiru_familias_estado: { Args: { p_rows: Json }; Returns: Json };
  kiru_familias_direcciones: { Args: { p_rows: Json }; Returns: Json };
  kiru_clases_tarea_diaria: { Args: Record<string, never>; Returns: Json };
  kiru_sesiones_previstas: { Args: { p_student: string; p_from: string; p_until: string }; Returns: Json };
};

/** Funciones de supervisión metodológica (comprueban en la base quién llama). */
type SupervisionFunctions = {
  kiru_supervision_evaluations: { Args: { p_since?: string }; Returns: Json };
  kiru_request_sc_review: { Args: { p_log: string; p_competencia: string; p_reason_code: string; p_reason: string; p_question: string; p_due_date?: string | null }; Returns: string };
  kiru_answer_sc_review: { Args: { p_review: string; p_body: string; p_criteria?: string }; Returns: string };
  kiru_sc_review_add_file: { Args: { p_message: string; p_path: string; p_name: string; p_mime: string; p_size: number }; Returns: string };
  kiru_sc_review_start_assessment: { Args: { p_review: string }; Returns: undefined };
  kiru_sc_review_ask_more: { Args: { p_review: string; p_body: string }; Returns: string };
  kiru_resolve_sc_review: {
    Args: { p_review: string; p_resolution: string; p_note?: string; p_criterion?: string; p_improvements?: string; p_manual_reference?: string; p_recommended?: string };
    Returns: Json;
  };
  kiru_methodology_warning_next_level: { Args: { p_mentor: string; p_competencia: string }; Returns: Json };
  kiru_methodology_warning_create: {
    Args: { p_mentor: string; p_competencia: string; p_criterion: string; p_improvements?: string; p_manual_reference?: string; p_recommended?: string };
    Returns: string;
  };
  kiru_methodology_warning_update: { Args: { p_warning: string; p_action: string; p_payload?: Json }; Returns: undefined };
  kiru_sc_review_correct: { Args: { p_review: string; p_new_score: number; p_reason: string }; Returns: undefined };
  kiru_supervision_tarea_diaria: { Args: Record<string, never>; Returns: Json };
};

/** Registro de sesiones y pagos del mentor. */
type MentorPayFunctions = {
  kiru_mentor_payouts_sync: { Args: { p_rows: Json }; Returns: Json };
  kiru_mentor_sessions: { Args: { p_mentor?: string }; Returns: MentorSessionRow[] };
  kiru_mentor_payout_checks: { Args: Record<string, never>; Returns: Json };
};

/** Desempeño de mentores (fase 1: solo administración; fase 2a: herramientas de Coordinación). */
type PerformanceFunctions = {
  kiru_perf_admin_overview: { Args: Record<string, never>; Returns: Json };
  kiru_perf_preview: { Args: { p_from: string; p_to: string }; Returns: Json };
  kiru_perf_recompute: { Args: Record<string, never>; Returns: Json };
  kiru_perf_update_settings: { Args: { p_mode: string; p_data_from: string; p_official_from: string }; Returns: undefined };
  kiru_set_student_tool: { Args: { p_student: string; p_tool: StudentPlanTool; p_required: boolean }; Returns: undefined };
  kiru_save_calculalo_check: {
    Args: { p_student: string; p_month: string; p_weeks: Json; p_prepared: boolean; p_quality?: number | null; p_note?: string };
    Returns: string;
  };
  kiru_log_error_mark: { Args: { p_log: string; p_kind: LogErrorKind; p_comment: string }; Returns: string };
  kiru_log_error_reply: { Args: { p_mark: string; p_body: string }; Returns: undefined };
  kiru_log_error_withdraw: { Args: { p_mark: string; p_reason: string }; Returns: undefined };
  kiru_evidence_visible: { Args: Record<string, never>; Returns: boolean };
  kiru_evidence_start: { Args: { p_evidence: string; p_body: string }; Returns: string };
  kiru_evidence_add_file: { Args: { p_message: string; p_path: string; p_name: string; p_mime: string; p_size: number }; Returns: string | null };
  kiru_evidence_send: { Args: { p_message: string }; Returns: undefined };
  kiru_evidence_review: { Args: { p_evidence: string; p_action: "validar" | "aclaracion"; p_comment?: string }; Returns: undefined };
  kiru_evidence_exemption_propose: { Args: { p_evidence: string; p_cause: EvidenceExemptionCause; p_note: string }; Returns: string };
  kiru_evidence_exemption_decide: { Args: { p_ids: string[]; p_approve: boolean; p_note?: string }; Returns: number };
  kiru_evidencias_tarea_diaria: { Args: Record<string, never>; Returns: Json };
  kiru_commitment_accept: { Args: { p_document: string; p_version: number }; Returns: string };
};

/** Asignaturas, recursos, preguntas y tareas con entrega (18/11/2026). */
export type SubjectNotificationKind = "tarea_nueva" | "tarea_recordatorio" | "tarea_entregada" | "tarea_revisada" | "tareas_no_entregadas";
export type SubjectItemKind = "recurso" | "pregunta" | "tarea";
export type SubjectItemStatus = "pendiente" | "a_tiempo" | "tarde" | "no_entregada" | "sin_responder" | "respondida" | "nuevo" | "visto";
export type SubjectAnswer = "si" | "a_medias" | "no";

export type SubjectRow = {
  id: string;
  code: string | null;
  name: string;
  description: string;
  owner_mentor_id: string | null;
  country: string;
  course_level: string | null;
  sort_order: number;
  archived_at: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type StudentSubjectRow = { student_id: string; subject_id: string; added_by: string | null; created_at: string };

export type SubjectItemRow = {
  id: string;
  student_id: string;
  subject_id: string;
  author_id: string | null;
  kind: SubjectItemKind;
  title: string;
  body: string;
  url: string | null;
  due_at: string | null;
  time_zone: string;
  requires_file: boolean;
  batch_id: string | null;
  seen_at: string | null;
  reviewed_at: string | null;
  reviewed_by: string | null;
  feedback: string;
  archived_at: string | null;
  legacy_record_id: string | null;
  created_at: string;
  updated_at: string;
};

export type SubjectItemStatusRow = SubjectItemRow & {
  subject_name: string;
  subject_code: string | null;
  first_submitted_at: string | null;
  last_submitted_at: string | null;
  submissions_count: number | null;
  last_answer: SubjectAnswer | null;
  status: SubjectItemStatus;
};

export type SubjectSubmissionRow = {
  id: string;
  item_id: string;
  student_id: string;
  answer: SubjectAnswer | null;
  comment: string;
  submitted_at: string;
  due_at_snapshot: string | null;
  late: boolean;
};

export type SubjectFileRow = {
  id: string;
  submission_id: string;
  item_id: string;
  student_id: string;
  storage_path: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  created_at: string;
  deleted_at: string | null;
  deleted_reason: string | null;
};

export type FamilySubjectTaskRow = {
  item_id: string;
  subject_name: string;
  kind: SubjectItemKind;
  title: string;
  due_at: string;
  time_zone: string;
  first_submitted_at: string | null;
  status: SubjectItemStatus;
  created_at: string;
};

export type SubjectTaskSummaryRow = { student_id: string; total: number; a_tiempo: number; tarde: number; no_entregada: number; pendiente: number };

type SubjectFunctions = {
  kiru_subject_create: { Args: { p_name: string; p_description?: string; p_common?: boolean }; Returns: string };
  kiru_subject_update: { Args: { p_subject: string; p_name?: string | null; p_archive?: boolean | null }; Returns: undefined };
  kiru_subject_make_common: { Args: { p_subject: string }; Returns: undefined };
  kiru_student_subject_set: { Args: { p_student: string; p_subject: string; p_visible: boolean }; Returns: undefined };
  kiru_subject_item_send: {
    Args: { p_students: string[]; p_subject: string; p_kind: SubjectItemKind; p_title: string; p_body?: string; p_url?: string | null; p_due_at?: string | null; p_requires_file?: boolean; p_time_zone?: string };
    Returns: string[];
  };
  kiru_subject_item_update: {
    Args: { p_item: string; p_title?: string | null; p_body?: string | null; p_url?: string | null; p_due_at?: string | null; p_archive?: boolean | null };
    Returns: undefined;
  };
  kiru_subject_item_review: { Args: { p_item: string; p_feedback?: string }; Returns: undefined };
  kiru_subject_item_seen: { Args: { p_items: string[] }; Returns: undefined };
  kiru_subject_submit: { Args: { p_item: string; p_answer?: SubjectAnswer | null; p_comment?: string; p_files?: Json }; Returns: string };
  kiru_family_subject_tasks: { Args: { p_student: string }; Returns: FamilySubjectTaskRow[] };
  kiru_subject_task_summary: { Args: { p_students: string[]; p_days?: number }; Returns: SubjectTaskSummaryRow[] };
  kiru_tareas_tarea_horaria: { Args: Record<string, never>; Returns: Json };
  kiru_entregas_caducadas: { Args: { p_limit?: number }; Returns: { storage_path: string }[] };
  kiru_entregas_marcar_borradas: { Args: { p_paths: string[] }; Returns: number };
};
