// Copyright (c) 2026, Jnaviere and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Support Ticket", {
//     refresh(frm) {

//     },
// });
frappe.ui.form.on('Support Ticket', {
    refresh: function (frm) {
        // Filter Task Performed to only show active tasks
        frm.fields_dict['activity_log'].grid.get_field('task_performed').get_query = function(doc, cdt, cdn) {
            return {
                filters: [
                    ['Standard Task', 'is_active', '=', 1]
                ]
            };
        };
    },
    
    validate: function(frm) {
        // Ensure at least one task is logged before resolving ticket
        if (frm.doc.status === 'Resolved' && (!frm.doc.activity_log || frm.doc.activity_log.length === 0)) {
            frappe.throw(__('You must log at least one task before resolving this ticket.'));
        }
    }
});
