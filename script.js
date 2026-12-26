// Tower Control - Version locale pour smartphone
// Toutes les données sont stockées dans localStorage

// Priorités Tower Control (pour l'ordre de tri)
const priorities = {
    high: { label: 'Essentiel', color: '#ef4444', emoji: '🔴', order: 1 },
    medium: { label: 'Important', color: '#f59e0b', emoji: '🟡', order: 2 },
    low: { label: 'Standard', color: '#10b981', emoji: '🟢', order: 3 }
};

let tasks = [];
let currentFilter = 'all';
let draggedTask = null;
let currentTaskId = null; // ID de la tâche en cours d'édition/suppression
let deletingFilteredTasks = false; // Indique si on supprime des tâches filtrées
let filteredTasksToDelete = []; // IDs des tâches filtrées à supprimer

// Éléments DOM
const taskList = document.getElementById('task-list');
const filterSelect = document.getElementById('filter-select');
const totalTasksEl = document.getElementById('total-tasks');
const highCountEl = document.getElementById('high-count');
const mediumCountEl = document.getElementById('medium-count');
const lowCountEl = document.getElementById('low-count');

// Modales
const noteModal = document.getElementById('note-modal');
const noteText = document.getElementById('note-text');
const noteTitle = document.getElementById('note-title');
const deleteConfirmModal = document.getElementById('delete-confirm-modal');
const deleteConfirmText = document.getElementById('delete-confirm-text');
const deleteConfirmTitle = document.getElementById('delete-confirm-title');
const editTaskModal = document.getElementById('edit-task-modal');
const editModalTitle = document.getElementById('edit-modal-title');
const deleteNoteConfirmModal = document.getElementById('delete-note-confirm-modal');
const deleteNoteTitle = document.getElementById('delete-note-title');

// Champs de la modal d'édition
const editTextInput = document.getElementById('edit-text-input');
const editDueDateInput = document.getElementById('edit-due-date-input');
const editNoteInput = document.getElementById('edit-note-input');

// Initialisation
init();

function init() {
    // Charger les tâches depuis localStorage
    loadTasks();
    
    // Gestion du filtre déroulant
    filterSelect.addEventListener('change', () => {
        currentFilter = filterSelect.value;
        renderTasks();
    });

    taskList.addEventListener('dragstart', handleDragStart);
    taskList.addEventListener('dragend', handleDragEnd);
    taskList.addEventListener('dragover', handleDragOver);
    taskList.addEventListener('drop', handleDrop);

    // Clic sur une tâche pour ouvrir la note si elle existe
    taskList.addEventListener('click', handleTaskClick);
    
    // Enregistrer les tâches quand on quitte la page
    window.addEventListener('beforeunload', saveTasksToStorage);
}

// ==================== LOCAL STORAGE ====================

function getStorageKey() {
    return 'towercontrol-tasks';
}

function loadTasks() {
    const savedTasks = localStorage.getItem(getStorageKey());
    if (savedTasks) {
        try {
            tasks = JSON.parse(savedTasks);
            // Convertir les dates string en objets Date si nécessaire
            tasks = tasks.map(task => ({
                ...task,
                createdAt: task.createdAt ? new Date(task.createdAt) : new Date()
            }));
        } catch (e) {
            console.error('Erreur de chargement des tâches:', e);
            tasks = [];
        }
    } else {
        tasks = [];
    }
    
    sortTasks();
    renderTasks();
}

function saveTasksToStorage() {
    // Sauvegarder toutes les tâches dans localStorage
    const tasksToSave = tasks.map(task => ({
        id: task.id,
        text: task.text,
        priority: task.priority,
        dueDate: task.dueDate,
        note: task.note,
        completed: task.completed,
        createdAt: task.createdAt ? task.createdAt.toISOString() : new Date().toISOString()
    }));
    
    localStorage.setItem(getStorageKey(), JSON.stringify(tasksToSave));
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// ==================== GESTION DES TACHES ====================

function openNewTaskModal() {
    currentTaskId = null; // null signifie nouvelle tâche
    editModalTitle.textContent = 'Nouvelle mission';
    editTextInput.value = '';
    document.querySelectorAll('input[name="edit-priority"]').forEach(radio => {
        radio.checked = false;
    });
    editDueDateInput.value = '';
    editNoteInput.value = '';
    editTaskModal.style.display = 'block';
}

function handleTaskClick(e) {
    // Ne pas déclencher si on a cliqué sur un bouton d'action
    if (e.target.closest('.action-btn')) return;
    
    const taskCard = e.target.closest('.task-card');
    if (taskCard) {
        const taskId = taskCard.dataset.id;
        const task = tasks.find(t => t.id === taskId);
        if (task && task.note && task.note.trim() !== '') {
            showNote(taskId);
        }
    }
}

function closeNoteModal() {
    // Réinitialiser le mode édition
    resetNoteModalButtons();
    noteModal.style.display = 'none';
}

function resetNoteModalButtons() {
    noteText.readOnly = true;
    noteText.classList.add('note-readonly');
    const editBtn = document.querySelector('#note-modal .btn-edit');
    const deleteBtn = document.querySelector('#note-modal .btn-delete');
    if (editBtn && deleteBtn) {
        editBtn.innerHTML = '<i class="fas fa-edit"></i> Modifier';
        editBtn.onclick = editNote;
        deleteBtn.style.display = 'flex';
    }
}

function closeDeleteConfirmModal() {
    deleteConfirmModal.style.display = 'none';
    currentTaskId = null;
    deletingFilteredTasks = false;
    filteredTasksToDelete = [];
}

function closeEditTaskModal() {
    editTaskModal.style.display = 'none';
    currentTaskId = null;
}

function closeDeleteNoteConfirmModal() {
    deleteNoteConfirmModal.style.display = 'none';
    currentTaskId = null;
}

// Ferme les modales si on clique en dehors
window.onclick = function(event) {
    if (event.target === noteModal) {
        closeNoteModal();
    }
    if (event.target === deleteConfirmModal) {
        closeDeleteConfirmModal();
    }
    if (event.target === editTaskModal) {
        closeEditTaskModal();
    }
    if (event.target === deleteNoteConfirmModal) {
        closeDeleteNoteConfirmModal();
    }
}

function showNote(id) {
    const task = tasks.find(t => t.id === id);
    if (task && task.note) {
        currentTaskId = id;
        noteTitle.textContent = task.text;
        noteText.value = task.note;
        noteText.readOnly = true;
        noteText.classList.add('note-readonly');
        resetNoteModalButtons();
        noteModal.style.display = 'block';
    }
}

function editNote() {
    if (!currentTaskId) return;
    
    const task = tasks.find(t => t.id === currentTaskId);
    if (task) {
        // Passer en mode édition
        noteText.readOnly = false;
        noteText.classList.remove('note-readonly');
        noteText.focus();
        // Changer le bouton Modifier en Enregistrer
        const editBtn = document.querySelector('#note-modal .btn-edit');
        const deleteBtn = document.querySelector('#note-modal .btn-delete');
        
        if (editBtn && deleteBtn) {
            editBtn.innerHTML = '<i class="fas fa-check"></i> Enregistrer';
            editBtn.onclick = saveEditedNote;
            deleteBtn.style.display = 'none';
        }
    }
}

function saveEditedNote() {
    if (!currentTaskId) return;
    
    const newNote = noteText.value.trim();
    const taskIndex = tasks.findIndex(t => t.id === currentTaskId);
    if (taskIndex !== -1) {
        tasks[taskIndex].note = newNote || null;
        saveTasksToStorage();
    }
    
    showNotification('Note modifiée !', 'success');
    resetNoteModalButtons();
    renderTasks();
}

function deleteNote() {
    if (!currentTaskId) return;
    
    const task = tasks.find(t => t.id === currentTaskId);
    if (task) {
        deleteNoteTitle.textContent = `Supprimer la note de "${task.text}"`;
        deleteNoteConfirmModal.style.display = 'block';
    }
}

function confirmDeleteNote() {
    if (!currentTaskId) return;
    
    const taskIndex = tasks.findIndex(t => t.id === currentTaskId);
    if (taskIndex !== -1) {
        tasks[taskIndex].note = null;
        saveTasksToStorage();
    }
    
    showNotification('Note supprimée !', 'success');
    closeDeleteNoteConfirmModal();
    closeNoteModal();
    renderTasks();
}

function sortTasks() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    tasks.sort((a, b) => {
        // Vérifier si tâches sont en retard
        const aDueDate = a.dueDate ? new Date(new Date(a.dueDate).setHours(0, 0, 0, 0)) : null;
        const bDueDate = b.dueDate ? new Date(new Date(b.dueDate).setHours(0, 0, 0, 0)) : null;
        
        const aIsOverdue = aDueDate && aDueDate < today && !a.completed;
        const bIsOverdue = bDueDate && bDueDate < today && !b.completed;
        
        // 1. Tâches en retard NON complétées d'abord (par priorité, puis par date de création)
        if (aIsOverdue && !bIsOverdue) return -1;
        if (!aIsOverdue && bIsOverdue) return 1;
        if (aIsOverdue && bIsOverdue) {
            const priorityA = priorities[a.priority].order;
            const priorityB = priorities[b.priority].order;
            if (priorityA !== priorityB) return priorityA - priorityB;
            // À priorité égale, trier par date de création (plus ancienne d'abord)
            const createdA = a.createdAt ? new Date(a.createdAt) : new Date('9999-12-31');
            const createdB = b.createdAt ? new Date(b.createdAt) : new Date('9999-12-31');
            return createdA - createdB;
        }
        
        // 2. Tâches non complétées avant les complétées
        if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
        }
        
        // 3. Par priorité
        const priorityA = priorities[a.priority].order;
        const priorityB = priorities[b.priority].order;
        
        if (priorityA !== priorityB) {
            return priorityA - priorityB;
        }

        // 4. Par date de création croissante (plus ancienne d'abord) à l'intérieur de chaque priorité
        const createdA = a.createdAt ? new Date(a.createdAt) : new Date('9999-12-31');
        const createdB = b.createdAt ? new Date(b.createdAt) : new Date('9999-12-31');
        return createdA - createdB;
    });
}

function renderTasks() {
    let filteredTasks = [];
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    switch (currentFilter) {
        case 'overdue':
            filteredTasks = tasks.filter(t => {
                if (!t.dueDate) return false;
                const dueDate = new Date(new Date(t.dueDate).setHours(0, 0, 0, 0));
                return dueDate < today && !t.completed;
            });
            break;
        case 'completed':
            filteredTasks = tasks.filter(t => t.completed);
            break;
        case 'all':
            filteredTasks = tasks;
            break;
        default:
            filteredTasks = tasks.filter(t => t.priority === currentFilter);
    }

    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<div class="empty-state"><i class="fas fa-tower-broadcast"></i><p>Aucune mission</p></div>';
    } else {
        taskList.innerHTML = filteredTasks.map(createTaskElement).join('');
    }
    updateStats();
}

function formatDateShort(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

function formatRelativeDate(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetDate = new Date(new Date(dateStr).setHours(0, 0, 0, 0));
    const diffDays = Math.floor((targetDate - today) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Aujourd'hui";
    if (diffDays === 1) return "Demain";
    if (diffDays === 2) return "Après-demain";
    if (diffDays === -1) return "Hier";
    if (diffDays === -2) return "Avant-hier";
    if (diffDays > 2 && diffDays < 7) return `Dans ${diffDays}j`;
    if (diffDays < -2 && diffDays > -7) return `Il y a ${Math.abs(diffDays)}j`;
    return formatDateShort(targetDate);
}

function createTaskElement(task) {
    const createdDate = task.createdAt ? formatRelativeDate(task.createdAt) : '';
    const dueDateText = task.dueDate ? formatRelativeDate(task.dueDate) : null;
    const isOverdue = task.dueDate && new Date(new Date(task.dueDate).setHours(0,0,0,0)) < new Date(new Date().setHours(0,0,0,0)) && !task.completed;
    const hasNote = task.note && task.note.trim() !== '';

    // Affichage des dates : createdAt > dueDate (si dueDate existe)
    let datesDisplay = createdDate;
    if (dueDateText) {
        datesDisplay += ` > ${dueDateText}`;
    }

    // Task text avec icône panneau jaune si en retard
    let taskTextContent = task.text;
    if (isOverdue) {
        taskTextContent = `<i class="fas fa-exclamation-triangle overdue-icon"></i>${task.text}`;
    }

    return `
        <div class="task-card ${task.priority} ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''} ${hasNote ? 'has-note' : ''}" 
             draggable="true" data-id="${task.id}" data-priority="${task.priority}">
            <div class="task-main">
                <div class="task-text ${isOverdue && !task.completed ? 'overdue-task-text' : ''}">${taskTextContent}</div>
                <div class="task-bottom">
                    <span class="due-date"><i class="fas fa-calendar-day"></i> ${datesDisplay}</span>
                    <div class="task-actions">
                        <button class="action-btn complete-btn" onclick="event.stopPropagation(); toggleComplete('${task.id}')" title="Terminer">
                            <i class="fas ${task.completed ? 'fa-undo-alt' : 'fa-check-circle'}"></i>
                        </button>
                        ${hasNote ? `<button class="action-btn note-btn" onclick="event.stopPropagation(); showNote('${task.id}')" title="Voir la note"><i class="fas fa-sticky-note"></i></button>` : ''}
                        <button class="action-btn edit-btn" onclick="event.stopPropagation(); openEditTaskModal('${task.id}')" title="Modifier">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete-btn" onclick="event.stopPropagation(); openDeleteConfirmModal('${task.id}')" title="Supprimer">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function toggleComplete(id) {
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex !== -1) {
        tasks[taskIndex].completed = !tasks[taskIndex].completed;
        sortTasks();
        saveTasksToStorage();
        renderTasks();
    }
}

function openDeleteConfirmModal(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        currentTaskId = id;
        deletingFilteredTasks = false;
        deleteConfirmTitle.textContent = task.text;
        deleteConfirmText.textContent = `Voulez-vous vraiment supprimer cette mission ?`;
        deleteConfirmModal.style.display = 'block';
    }
}

function confirmDeleteSingleTask() {
    if (!currentTaskId) return;
    
    const taskIndex = tasks.findIndex(t => t.id === currentTaskId);
    if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1);
        saveTasksToStorage();
    }
    
    closeDeleteConfirmModal();
    renderTasks();
    updateStats();
    showNotification('Mission supprimée !', 'success');
}

function deleteTask(id) {
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1);
        saveTasksToStorage();
    }
    renderTasks();
    updateStats();
}

function openEditTaskModal(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        currentTaskId = id;
        editModalTitle.textContent = 'Modifier la mission';
        editTextInput.value = task.text;
        
        // Sélectionner la priorité
        document.querySelectorAll('input[name="edit-priority"]').forEach(radio => {
            radio.checked = (radio.value === task.priority);
        });
        
        editDueDateInput.value = task.dueDate || '';
        editNoteInput.value = task.note || '';
        
        editTaskModal.style.display = 'block';
    }
}

function saveEditTask() {
    if (!currentTaskId) {
        // Nouvelle tâche
        const text = editTextInput.value.trim();
        if (!text) {
            showNotification('Le titre de la mission est obligatoire', 'error');
            return;
        }
        
        const selectedPriority = document.querySelector('input[name="edit-priority"]:checked');
        if (!selectedPriority) {
            showNotification('La priorité est obligatoire', 'error');
            return;
        }
        
        const dueDate = editDueDateInput.value || null;
        const note = editNoteInput.value.trim() || null;
        
        const newTask = {
            id: generateId(),
            text,
            priority: selectedPriority.value,
            dueDate: dueDate,
            note: note,
            completed: false,
            createdAt: new Date()
        };
        
        tasks.push(newTask);
        sortTasks();
        saveTasksToStorage();
        
        showNotification('Mission ajoutée !', 'success');
        closeEditTaskModal();
        renderTasks();
    } else {
        // Modification de tâche existante
        const task = tasks.find(t => t.id === currentTaskId);
        if (!task) return;
        
        const newText = editTextInput.value.trim();
        if (!newText) {
            showNotification('Le titre de la mission est obligatoire', 'error');
            return;
        }
        
        const selectedPriority = document.querySelector('input[name="edit-priority"]:checked');
        if (!selectedPriority) {
            showNotification('La priorité est obligatoire', 'error');
            return;
        }
        
        const taskIndex = tasks.findIndex(t => t.id === currentTaskId);
        if (taskIndex !== -1) {
            tasks[taskIndex] = {
                ...tasks[taskIndex],
                text: newText,
                priority: selectedPriority.value,
                dueDate: editDueDateInput.value || null,
                note: editNoteInput.value.trim() || null
            };
        }

        saveTasksToStorage();
        closeEditTaskModal();
        showNotification('Mission modifiée !', 'success');
        sortTasks();
        renderTasks();
    }
}

function formatDate(date) {
    const today = new Date(); today.setHours(0,0,0,0);
    const taskDate = new Date(date); taskDate.setHours(0,0,0,0);
    const diffDays = Math.ceil((taskDate - today) / (1000*60*60*24));

    if (diffDays === 0) return 'Aujourd\'hui';
    if (diffDays === 1) return 'Demain';
    if (diffDays === -1) return 'Hier';
    if (diffDays < 0) return `Il y a ${Math.abs(diffDays)} jours`;
    if (diffDays < 7) return `Dans ${diffDays} jours`;
    return taskDate.toLocaleDateString('fr-FR');
}

function updateStats() {
    const total = tasks.length;
    totalTasksEl.textContent = `${total} ${total <= 1 ? 'mission' : 'missions'}`;
    highCountEl.textContent = `${tasks.filter(t => t.priority === 'high').length} essentiel`;
    mediumCountEl.textContent = `${tasks.filter(t => t.priority === 'medium').length} important`;
    lowCountEl.textContent = `${tasks.filter(t => t.priority === 'low').length} standard`;
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `<i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation' : 'info'}-circle"></i> <span>${message}</span>`;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2500);
}

// ==================== FONCTIONS EXPORT/IMPORT ====================

function exportTasks() {
    // Créer un objet avec toutes les tâches
    const exportData = {
        version: '1.0',
        date: new Date().toISOString(),
        tasks: tasks.map(task => ({
            text: task.text,
            priority: task.priority,
            dueDate: task.dueDate,
            note: task.note,
            completed: task.completed,
            createdAt: task.createdAt ? task.createdAt.toISOString() : new Date().toISOString()
        }))
    };
    
    // Convertir en JSON
    const jsonString = JSON.stringify(exportData, null, 2);
    
    // Créer un Blob et un lien de téléchargement
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // Créer un lien et déclencher le téléchargement
    const a = document.createElement('a');
    a.href = url;
    a.download = `TC_${tasks.length}m_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    
    // Nettoyer
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Tâches exportées avec succès !', 'success');
}

async function triggerImport() {
    // Essayer d'utiliser l'API File System Access si disponible
    if ('showOpenFilePicker' in window) {
        try {
            const [fileHandle] = await window.showOpenFilePicker({
                types: [{
                    description: 'Fichiers JSON',
                    accept: {
                        'application/json': ['.json']
                    }
                }],
                startIn: 'downloads',
                multiple: false
            });
            
            if (fileHandle) {
                const file = await fileHandle.getFile();
                handleImportFile({ target: { files: [file] } });
            }
        } catch (error) {
            // L'utilisateur a annulé ou il y a une erreur
            console.log('File System Access API non disponible ou annulé, utilisation de la méthode classique');
            document.getElementById('import-file').click();
        }
    } else {
        // Méthode classique
        document.getElementById('import-file').click();
    }
}

function handleImportFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importData = JSON.parse(e.target.result);
            
            // Vérifier que le fichier contient bien des tâches
            if (!importData.tasks || !Array.isArray(importData.tasks)) {
                showNotification('Fichier invalide : aucune tâche trouvée', 'error');
                return;
            }
            
            let importedCount = 0;
            
            importData.tasks.forEach(taskData => {
                // Vérifier les champs requis
                if (taskData.text) {
                    const newTask = {
                        id: generateId(),
                        text: taskData.text,
                        priority: taskData.priority || 'low',
                        dueDate: taskData.dueDate || null,
                        note: taskData.note || null,
                        completed: taskData.completed || false,
                        createdAt: taskData.createdAt ? new Date(taskData.createdAt) : new Date()
                    };
                    
                    tasks.push(newTask);
                    importedCount++;
                }
            });
            
            if (importedCount > 0) {
                sortTasks();
                saveTasksToStorage();
                showNotification(`${importedCount} mission(s) importée(s) avec succès !`, 'success');
                renderTasks();
            } else {
                showNotification('Aucune tâche valide trouvée dans le fichier', 'error');
            }
            
        } catch (error) {
            console.error('Erreur de parsing:', error);
            showNotification('Fichier JSON invalide', 'error');
        }
        
        // Réinitialiser l'input file
        document.getElementById('import-file').value = '';
    };
    
    reader.readAsText(file);
}

// ==================== SUPPRESSION DES TACHES FILTREES ====================

function deleteFilteredTasks() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Obtenir les tâches filtrées selon le filtre actuel
    let filteredTasks = [];
    
    switch (currentFilter) {
        case 'overdue':
            filteredTasks = tasks.filter(t => {
                if (!t.dueDate) return false;
                const dueDate = new Date(new Date(t.dueDate).setHours(0, 0, 0, 0));
                return dueDate < today && !t.completed;
            });
            break;
        case 'completed':
            filteredTasks = tasks.filter(t => t.completed);
            break;
        case 'all':
            filteredTasks = tasks;
            break;
        default:
            filteredTasks = tasks.filter(t => t.priority === currentFilter);
    }
    
    if (filteredTasks.length === 0) {
        showNotification('Aucune mission à supprimer', 'info');
        return;
    }
    
    // Préparer la modal
    deletingFilteredTasks = true;
    filteredTasksToDelete = filteredTasks.map(t => t.id);
    
    // Mapper le filtre à un nom lisible
    const filterNames = {
        'all': 'Toutes',
        'high': 'Essentiel',
        'medium': 'Important',
        'low': 'Standard',
        'overdue': 'En retard',
        'completed': 'Complété'
    };
    
    const filterName = filterNames[currentFilter] || currentFilter;
    
    // Titre = uniquement le nom du filtre
    const title = filterName;
    
    const text = `Voulez-vous vraiment supprimer les ${filteredTasks.length} mission(s) ${currentFilter === 'all' ? '' : filterName.toLowerCase()} ?`;
    
    document.getElementById('delete-confirm-title').textContent = title;
    document.getElementById('delete-confirm-text').textContent = text;
    
    // Afficher la modal
    deleteConfirmModal.style.display = 'block';
}

function confirmDeleteFilteredTasks() {
    if (filteredTasksToDelete.length === 0) return;
    
    // Supprimer les tâches
    tasks = tasks.filter(task => !filteredTasksToDelete.includes(task.id));
    saveTasksToStorage();
    
    showNotification(`${filteredTasksToDelete.length} mission(s) supprimée(s) !`, 'success');
    closeDeleteConfirmModal();
    renderTasks();
    updateStats();
}

function confirmDeleteAction() {
    if (deletingFilteredTasks) {
        confirmDeleteFilteredTasks();
    } else {
        confirmDeleteSingleTask();
    }
}

// ==================== DRAG & DROP ====================

function handleDragStart(e) {
    draggedTask = e.target.closest('.task-card');
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
    draggedTask = null;
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    const targetCard = e.target.closest('.task-card');
    if (!targetCard || targetCard === draggedTask) return;
    const targetCenterY = targetCard.getBoundingClientRect().top + targetCard.getBoundingClientRect().height / 2;
    if (e.clientY < targetCenterY) {
        taskList.insertBefore(draggedTask, targetCard);
    } else {
        taskList.insertBefore(draggedTask, targetCard.nextSibling || null);
    }
}

function handleDrop(e) {
    e.preventDefault();
    e.target.classList.remove('dragging');

    const newOrder = Array.from(taskList.children)
        .filter(c => c.classList.contains('task-card'))
        .map(c => c.dataset.id);

    // Mettre à jour l'ordre des tâches
    newOrder.forEach((id, index) => {
        const taskIndex = tasks.findIndex(t => t.id === id);
        if (taskIndex !== -1) {
            tasks[taskIndex].order = index;
        }
    });
    
    saveTasksToStorage();
    renderTasks();
}

// ==================== EXPORT POUR HTML ====================

window.toggleComplete = toggleComplete;
window.deleteTask = deleteTask;
window.showNote = showNote;
window.closeNoteModal = closeNoteModal;
window.editNote = editNote;
window.deleteNote = deleteNote;
window.openNewTaskModal = openNewTaskModal;
window.openEditTaskModal = openEditTaskModal;
window.saveEditTask = saveEditTask;
window.openDeleteConfirmModal = openDeleteConfirmModal;
window.confirmDeleteAction = confirmDeleteAction;
window.exportTasks = exportTasks;
window.handleImportFile = handleImportFile;
window.triggerImport = triggerImport;
window.deleteFilteredTasks = deleteFilteredTasks;
