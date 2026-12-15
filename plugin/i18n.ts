const KEYS = "username|badges|decorations|joined|connections|credits|tools|reset|show|close|presets|name|save|load|delete|export|paste|import|copied|done|invalid|real|fake|key|language".split("|");

export const LANGUAGES: Record<string, [string, string]> = {
    en: ["English", "Username|Badges|Decorations|Joined|Connections|Credits|Tools|Reset|Show My Profile|Close|Presets|Preset name|Save|Load|Delete|Export to clipboard|Paste settings here|Import|Copied|Done|Invalid data|Show real profile|Show custom profile|Shortcut: Ctrl +|Language"],
    fr: ["Français", "Pseudo|Badges|Décorations|Inscription|Connexions|Crédits|Outils|Réinitialiser|Voir mon profil|Fermer|Préréglages|Nom du préréglage|Enregistrer|Charger|Supprimer|Exporter (presse-papiers)|Colle les réglages ici|Importer|Copié|Terminé|Données invalides|Voir le vrai profil|Voir le profil modifié|Raccourci : Ctrl +|Langue"],
    es: ["Español", "Usuario|Insignias|Decoraciones|Registro|Conexiones|Créditos|Herramientas|Restablecer|Ver mi perfil|Cerrar|Preajustes|Nombre|Guardar|Cargar|Eliminar|Exportar al portapapeles|Pega los ajustes aquí|Importar|Copiado|Listo|Datos no válidos|Ver perfil real|Ver perfil personalizado|Atajo: Ctrl +|Idioma"],
    pt: ["Português", "Usuário|Emblemas|Decorações|Cadastro|Conexões|Créditos|Ferramentas|Redefinir|Ver meu perfil|Fechar|Predefinições|Nome|Salvar|Carregar|Excluir|Exportar para a área de transferência|Cole as configurações aqui|Importar|Copiado|Pronto|Dados inválidos|Ver perfil real|Ver perfil personalizado|Atalho: Ctrl +|Idioma"],
    de: ["Deutsch", "Benutzername|Abzeichen|Dekorationen|Beigetreten|Verbindungen|Mitwirkende|Werkzeuge|Zurücksetzen|Mein Profil|Schließen|Vorlagen|Vorlagenname|Speichern|Laden|Löschen|In Zwischenablage exportieren|Einstellungen hier einfügen|Importieren|Kopiert|Fertig|Ungültige Daten|Echtes Profil zeigen|Angepasstes Profil zeigen|Kürzel: Strg +|Sprache"],
    it: ["Italiano", "Nome utente|Badge|Decorazioni|Iscrizione|Connessioni|Crediti|Strumenti|Reimposta|Mostra profilo|Chiudi|Preset|Nome preset|Salva|Carica|Elimina|Esporta negli appunti|Incolla qui le impostazioni|Importa|Copiato|Fatto|Dati non validi|Mostra profilo reale|Mostra profilo modificato|Scorciatoia: Ctrl +|Lingua"],
    ru: ["Русский", "Имя|Значки|Украшения|Регистрация|Связи|Авторы|Инструменты|Сброс|Мой профиль|Закрыть|Пресеты|Название|Сохранить|Загрузить|Удалить|Экспорт в буфер|Вставьте настройки|Импорт|Скопировано|Готово|Неверные данные|Настоящий профиль|Изменённый профиль|Клавиши: Ctrl +|Язык"],
    zh: ["中文", "用户名|徽章|装饰|加入时间|关联账号|鸣谢|工具|重置|查看我的资料|关闭|预设|预设名称|保存|加载|删除|导出到剪贴板|在此粘贴设置|导入|已复制|完成|数据无效|显示真实资料|显示自定义资料|快捷键：Ctrl +|语言"],
    ja: ["日本語", "ユーザー名|バッジ|装飾|登録日|接続|クレジット|ツール|リセット|プロフィール表示|閉じる|プリセット|プリセット名|保存|読み込む|削除|クリップボードに出力|設定を貼り付け|取り込む|コピーしました|完了|無効なデータ|本来のプロフィール|カスタムプロフィール|ショートカット：Ctrl +|言語"],
    ar: ["العربية", "اسم المستخدم|الشارات|الزخارف|تاريخ الانضمام|الروابط|الشكر|الأدوات|إعادة ضبط|عرض ملفي|إغلاق|الإعدادات المحفوظة|الاسم|حفظ|تحميل|حذف|تصدير إلى الحافظة|الصق الإعدادات هنا|استيراد|تم النسخ|تم|بيانات غير صالحة|عرض الملف الحقيقي|عرض الملف المخصص|الاختصار: Ctrl +|اللغة"],
};

export function t(language: string | undefined, key: string) {
    const [, words] = LANGUAGES[language ?? "en"] ?? LANGUAGES.en;
    return words.split("|")[KEYS.indexOf(key)] ?? key;
}
