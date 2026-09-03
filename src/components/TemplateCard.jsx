
import React, { useState, useEffect, useRef } from 'react';
import { Star, Clock, Repeat, Search, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import TopBar from './TopBar';
import api from '../data/api';

// Single Template Card Component with pure inline CSS
export function SingleTemplateCard({ template, onPreview, onUse, onToggleStar }) {
  const [starred, setStarred] = useState(template?.isStarred || false);

  const handleStarClick = () => {
    setStarred(!starred);
    if (onToggleStar) onToggleStar(template?.id, !starred);
  };

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '14px',
        border: '1px solid #E5E7EB',
        borderLeft: '5px solid #1E0078',
        padding: '16px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* Title & Favorite Star Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4
          style={{
            margin: 0,
            fontSize: '15px',
            fontWeight: '700',
            color: '#130046',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          {template?.title || 'Create an Web UI for Task Entry'}
        </h4>

        <button
          onClick={handleStarClick}
          aria-label="favorite"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Star
            size={20}
            color={starred ? '#FFC107' : '#D1D5DB'}
            fill={starred ? '#FFC107' : 'none'}
          />
        </button>
      </div>

      {/* Description */}
      <p
        style={{
          margin: 0,
          fontSize: '13px',
          color: '#6B7280',
          lineHeight: '1.4',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {template?.description ||
          'Standard procedure for weekly calibration of CNC machines and robotic arm actuators to ensure precision.'}
      </p>

      {/* Meta Row (Est. Time & Recurring) */}
      <div style={{ display: 'flex', alignItems: 'center', margin: '2px 0' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '6px', color: '#00A8FF', fontSize: '13px', fontWeight: '600' }}>
          <Clock size={15} color="#00A8FF" />
          <span>Est. {template?.estimatedHours || '4h'}</span>
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '6px', color: '#4F46E5', fontSize: '13px', fontWeight: '600' }}>
          <Repeat size={15} color="#4F46E5" />
          <span>Recurring: {template?.isRecurring !== false ? 'Yes' : 'No'}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '12px', marginTop: '4px' }}>
        <button
          onClick={() => onPreview && onPreview(template)}
          style={{
            flex: 1,
            padding: '10px 16px',
            borderRadius: '10px',
            border: '1px solid #E5E7EB',
            backgroundColor: '#FFFFFF',
            color: '#1F2937',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            textAlign: 'center',
          }}
        >
          Preview
        </button>

        <button
          onClick={() => onUse && onUse(template)}
          style={{
            flex: 1,
            padding: '10px 16px',
            borderRadius: '10px',
            border: 'none',
            background: 'linear-gradient(100.61deg, #130046 4.11%, #2F00AC 100.91%)',
            color: '#FFFFFF',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            textAlign: 'center',
          }}
        >
          Use Template
        </button>
      </div>
    </div>
  );
}

// react-select inline styling matching design system (drawer selects)
const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    borderRadius: 12,
    borderColor: state.isFocused ? '#2F00AC' : '#E5E7EB',
    boxShadow: 'none',
    '&:hover': { borderColor: '#2F00AC' },
  }),
  placeholder: (base) => ({ ...base, color: '#9CA3AF', fontSize: 14 }),
  singleValue: (base) => ({ ...base, color: '#1F2937', fontSize: 14 }),
  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
};

// Main Page Component (Task Templates / Recurring Tasks)
export default function TemplateCard({ template, onPreview, onUse }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const bodyOverflowRef = useRef(document.body.style.overflow);

  // --- Template data ---
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);

  // --- Filter selections (Category, Client, Project, Priority, Status, Task Type only) ---
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedClient, setSelectedClient] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedPriority, setSelectedPriority] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedTaskType, setSelectedTaskType] = useState(null);

  // --- Dropdown option lists ---
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [clientOptions, setClientOptions] = useState([]);
  const [projectOptions, setProjectOptions] = useState([]);
  const [priorityOptions, setPriorityOptions] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);
  const [taskTypeOptions, setTaskTypeOptions] = useState([]);

  // --- Loading flags ---
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingClients, setLoadingClients] = useState(false);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [loadingPriorities, setLoadingPriorities] = useState(false);
  const [loadingStatuses, setLoadingStatuses] = useState(false);
  const [loadingTaskTypes, setLoadingTaskTypes] = useState(false);

  // Fetch template list, applying whichever filter fields are set
  function fetchTemplates(filters = {}) {
    setLoading(true);
    const payload = {
      category_cd: filters.category?.value || undefined,
      client_cd: filters.client?.value || undefined,
      project_cd: filters.project?.value || undefined,
      priority: filters.priority?.value || undefined,
      status: filters.status?.value || undefined,
      task_type: filters.taskType?.value || undefined,
    };

    api.post('get-template-list', payload)
      .then(({ data: body }) => {
        if (!body?.error) {
          setTemplates(body.data ?? []);
        }
      })
      .catch((err) => console.error('Failed to load templates', err))
      .finally(() => setLoading(false));
  }

  // Initial load: templates + dropdown option lists
  useEffect(() => {
    fetchTemplates();

    setLoadingCategories(true);
    api.post('get-client-cat-dd', { operation: 'ClientCategory' })
      .then(({ data: body }) => {
        if (body?.status) {
          setCategoryOptions(
            (body.data ?? []).map((c) => ({ value: c.ClientCategory, label: c.ClientCategory }))
          );
        }
      })
      .catch((err) => console.error('Failed to load categories', err))
      .finally(() => setLoadingCategories(false));


    setLoadingTaskTypes(true);
    api.post('get-ticket-dropdown', { appName: 'WorkFlow', type: 'Task' })
      .then(({ data: body }) => {
        if (body?.data) {
          setTaskTypeOptions(
            (body.data ?? []).map((t) => ({ value: t.OfficeTask_Cd, label: t.Task_Name }))
          );
        }
      })
      .catch((err) => console.error('Failed to load task types', err))
      .finally(() => setLoadingTaskTypes(false));
  }, []);

  // Cascading dropdown: Clients and Projects when Category changes
  useEffect(() => {
    if (!selectedCategory) {
      setClientOptions([]);
      setProjectOptions([]);
      return;
    }

    setLoadingClients(true);
    setLoadingProjects(true);

    api.post('get-client-cat-dd', { operation: 'Client', ClientCat: selectedCategory.value })
      .then(({ data: body }) => {
        if (body?.status) {
          setClientOptions((body.data ?? []).map((c) => ({ value: c.Client_Cd, label: c.ClientName })));
        }
      })
      .catch((err) => console.error('Failed to load clients', err))
      .finally(() => setLoadingClients(false));

    api.post('get-client-cat-dd', { operation: 'Project', ClientCat: selectedCategory.value })
      .then(({ data: body }) => {
        if (body?.status) {
          setProjectOptions((body.data ?? []).map((p) => ({ value: p.Project_Cd, label: p.ProjectName })));
        }
      })
      .catch((err) => console.error('Failed to load projects', err))
      .finally(() => setLoadingProjects(false));
  }, [selectedCategory]);

  function handleApplyFilters() {
    setShowFilterModal(false);
    fetchTemplates({
      category: selectedCategory,
      client: selectedClient,
      project: selectedProject,
      priority: selectedPriority,
      status: selectedStatus,
      taskType: selectedTaskType,
    });
  }

  function handleResetFilters() {
    setSelectedCategory(null);
    setSelectedClient(null);
    setSelectedProject(null);
    setSelectedPriority(null);
    setSelectedStatus(null);
    setSelectedTaskType(null);
    setShowFilterModal(false);
    fetchTemplates();
  }

  useEffect(() => {
    if (showFilterModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = bodyOverflowRef.current;
    }

    return () => {
      document.body.style.overflow = bodyOverflowRef.current;
    };
  }, [showFilterModal]);
  // Client-side search on top of whatever filters are applied
  const filteredTemplates = templates.filter((t) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    const title = (t.task_title || '').toLowerCase();
    const desc = (t.task_description || '').toLowerCase();
    return title.includes(q) || desc.includes(q);
  });

  // If a single template prop is passed, render just the card
  if (template) {
    return <SingleTemplateCard template={template} onPreview={onPreview} onUse={onUse} />;
  }

  // Full Screen Layout matching the uploaded image
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: '#FAF9FF',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        boxSizing: 'border-box',
      }}
     >

      <TopBar title="Task Templates" onBack={() => navigate(-1)} variant="centered" />

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '0 20px 40px 20px',
        }}
      >
        {/* Subtitle & Search Bar Container */}
        <div
          style={{
            padding: '16px 0 8px 0',
            position: 'sticky',
            top: 0,
            zIndex: 20,
            backgroundColor: '#FAF9FF',
          }}
        >
          <p style={{ margin: '0 0 14px 0', fontSize: '13px', color: '#6B7280' }}>
            Choose a template to create your task instantly.
          </p>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '10px',
                padding: '10px 14px',
              }}
            >
              <Search size={18} color="#9CA3AF" />
              <input
                type="text"
                placeholder="Search template..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontSize: '14px',
                  color: '#1F2937',
                  backgroundColor: 'transparent',
                }}
              />
            </div>

            <button
              onClick={() => setShowFilterModal(true)}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(100.61deg, #130046 4.11%, #2F00AC 100.91%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <SlidersHorizontal size={18} color="#FFFFFF" />
            </button>
          </div>
        </div>

        {/* Template Cards List */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            paddingTop: '16px',
          }}
        >
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6B7280' }}>
              Loading templates...
            </div>
          ) : filteredTemplates.length > 0 ? (
            filteredTemplates.map((item) => {
              const mapped = {
                id: item.task_id,
                title: item.task_title,
                description: item.task_description,
                estimatedHours: `${item.estimate_hrs || 0}h`,
                isRecurring: item.is_recurring === '1',
                isStarred: false,
              };
              return (
                <SingleTemplateCard
                  key={item.task_id}
                  template={mapped}
                  onPreview={() => console.log('Preview', item.task_id)}
                  onUse={() =>
                    navigate('/create-task', {
                      state: {
                        templateId: item.task_id,
                        isTemplate: true,
                      },
                    })
                  }
                />
              );
            })
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6B7280', fontSize: '14px' }}>
              No templates found.
            </div>
          )}
        </div>
      </div>

      {/* Filter Overlay */}
      <div
        onClick={() => setShowFilterModal(false)}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 10, 30, 0.45)',
          zIndex: 90,
          display: showFilterModal ? 'block' : 'none',
        }}
      />

      {/* Filter Sidebar Drawer */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          maxWidth: '380px',
          backgroundColor: '#FFFFFF',
          boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.15)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          transform: showFilterModal ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s ease',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderBottom: '1px solid #E5E7EB',
          }}
        >
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#130046' }}>Filters</h3>
          <button
            onClick={() => setShowFilterModal(false)}
            style={{ background: 'none', border: 'none', fontSize: '20px', color: '#6B7280', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Category</label>
            <Select
              styles={selectStyles}
              options={categoryOptions}
              value={selectedCategory}
              onChange={(val) => {
                setSelectedCategory(val);
                setSelectedClient(null);
                setSelectedProject(null);
              }}
              isLoading={loadingCategories}
              isClearable
              placeholder="All Categories"
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Client</label>
            <Select
              styles={selectStyles}
              options={clientOptions}
              value={selectedClient}
              onChange={setSelectedClient}
              isLoading={loadingClients}
              isDisabled={!selectedCategory}
              isClearable
              placeholder={selectedCategory ? 'All Clients' : 'Select Category First'}
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Project</label>
            <Select
              styles={selectStyles}
              options={projectOptions}
              value={selectedProject}
              onChange={setSelectedProject}
              isLoading={loadingProjects}
              isDisabled={!selectedCategory}
              isClearable
              placeholder={selectedCategory ? 'All Projects' : 'Select Category First'}
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Task Type</label>
            <Select
              styles={selectStyles}
              options={taskTypeOptions}
              value={selectedTaskType}
              onChange={setSelectedTaskType}
              isLoading={loadingTaskTypes}
              isClearable
              placeholder="All Types"
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '12px',
            padding: '16px 20px',
            borderTop: '1px solid #E5E7EB',
            backgroundColor: '#FFFFFF',
          }}
        >
          <button
            onClick={handleResetFilters}
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '12px',
              border: '1px solid #130046',
              backgroundColor: '#FFFFFF',
              color: '#130046',
              fontWeight: '700',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            Reset
          </button>

          <button
            onClick={handleApplyFilters}
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '12px',
              border: 'none',
              background: 'linear-gradient(135deg, #130046 0%, #2F00AC 100%)',
              color: '#FFFFFF',
              fontWeight: '700',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}