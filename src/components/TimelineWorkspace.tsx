import { useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Film,
  FolderOpen,
  Image as ImageIcon,
  MessageSquare,
  Plus,
  Send,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  INITIAL_PROJECT_MESSAGES,
  INITIAL_TASKS,
  PROJECTS,
  TEAM_MEMBERS,
  TIMELINE_DAYS,
  type MemberId,
  type TaskFile,
  type TimelineTask,
} from '../data/cadenceData';

type WorkspaceView = 'timeline' | 'files' | 'notes' | 'convo';
type PhaseName = 'Design' | 'Concepting' | 'Production';

const DAY_COL_WIDTH = 56;

function fileTypeIcon(type: TaskFile['type']) {
  switch (type) {
    case 'Video':
      return <Film className="w-4 h-4 text-[#151517]" aria-hidden="true" />;
    case 'Image':
      return <ImageIcon className="w-4 h-4 text-[#151517]" aria-hidden="true" />;
    default:
      return <FileText className="w-4 h-4 text-[#151517]" aria-hidden="true" />;
  }
}

export function TimelineWorkspace() {
  const [tasks, setTasks] = useState<TimelineTask[]>(INITIAL_TASKS);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('campaign');
  const [activeView, setActiveView] = useState<WorkspaceView>('timeline');
  const [phaseFilter, setPhaseFilter] = useState<PhaseName | 'All'>('All');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [showNewTaskForm, setShowNewTaskForm] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPhase, setNewTaskPhase] = useState<PhaseName>('Design');
  const [newTaskStart, setNewTaskStart] = useState(8);
  const [newTaskDuration, setNewTaskDuration] = useState(4);
  const [commentDraft, setCommentDraft] = useState('');
  const [messages, setMessages] = useState(INITIAL_PROJECT_MESSAGES);
  const [convoDraft, setConvoDraft] = useState('');
  const [briefs, setBriefs] = useState<Record<string, string>>(() =>
    PROJECTS.reduce<Record<string, string>>((acc, p) => {
      acc[p.id] = p.brief;
      return acc;
    }, {})
  );
  const [dayOffset, setDayOffset] = useState(0);

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[0],
    [selectedProjectId]
  );

  const projectTasks = useMemo(
    () => tasks.filter((t) => t.projectId === selectedProjectId),
    [tasks, selectedProjectId]
  );

  const visibleTasks = useMemo(
    () =>
      phaseFilter === 'All'
        ? projectTasks
        : projectTasks.filter((t) => t.phase === phaseFilter),
    [projectTasks, phaseFilter]
  );

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId) ?? null,
    [tasks, selectedTaskId]
  );

  const phaseSummaries = useMemo(() => {
    const phases: PhaseName[] = ['Design', 'Concepting', 'Production'];
    return phases.map((phase) => {
      const pTasks = projectTasks.filter((t) => t.phase === phase);
      const fileCount = pTasks.reduce((sum, t) => sum + t.files.length, 0);
      return { phase, taskCount: pTasks.length, fileCount };
    });
  }, [projectTasks]);

  const allProjectFiles = useMemo(() => {
    return projectTasks.flatMap((t) =>
      t.files.map((file) => ({ ...file, taskTitle: t.title, phase: t.phase, taskId: t.id }))
    );
  }, [projectTasks]);

  const projectMessages = messages[selectedProjectId] ?? [];

  const handleToggleComplete = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleShiftTask = (taskId: string, deltaStart: number, deltaDuration = 0) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const nextStart = Math.max(0, Math.min(16, t.startDay + deltaStart));
        const nextDur = Math.max(1.5, Math.min(12, t.duration + deltaDuration));
        return { ...t, startDay: nextStart, duration: nextDur };
      })
    );
  };

  const handleUpdateTaskNote = (taskId: string, note: string) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, note } : t)));
  };

  const handleAddTaskComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask || !commentDraft.trim()) return;
    const newComment = {
      id: `c-${Date.now()}`,
      authorId: 'maya' as MemberId,
      text: commentDraft.trim(),
      time: 'Just now',
    };
    setTasks((prev) =>
      prev.map((t) =>
        t.id === selectedTask.id
          ? { ...t, comments: [...t.comments, newComment] }
          : t
      )
    );
    setCommentDraft('');
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const newTask: TimelineTask = {
      id: `t-${Date.now()}`,
      projectId: selectedProjectId,
      phase: newTaskPhase,
      title: newTaskTitle.trim(),
      startDay: Math.max(0, Math.min(16, newTaskStart)),
      duration: Math.max(2, Math.min(10, newTaskDuration)),
      assignees: ['maya', 'liam'],
      completed: false,
      priority: 'Standard',
      note: 'Newly added on the live timeline. Click to attach briefs, files, or notes.',
      files: [],
      comments: [],
    };
    setTasks((prev) => [...prev, newTask]);
    setNewTaskTitle('');
    setShowNewTaskForm(false);
    setSelectedTaskId(newTask.id);
    setActiveView('timeline');
  };

  const handleSendConvo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!convoDraft.trim()) return;
    const entry = {
      id: `m-${Date.now()}`,
      authorId: 'maya' as MemberId,
      text: convoDraft.trim(),
      time: 'Just now',
      tag: activeProject.name,
    };
    setMessages((prev) => ({
      ...prev,
      [selectedProjectId]: [...(prev[selectedProjectId] ?? []), entry],
    }));
    setConvoDraft('');
  };

  const handleCycleProject = (direction: -1 | 1) => {
    const idx = PROJECTS.findIndex((p) => p.id === selectedProjectId);
    const nextIdx = (idx + direction + PROJECTS.length) % PROJECTS.length;
    setSelectedProjectId(PROJECTS[nextIdx].id);
    setSelectedTaskId(null);
    setPhaseFilter('All');
  };

  const visibleDays = useMemo(() => {
    const start = Math.max(0, Math.min(4, dayOffset));
    return TIMELINE_DAYS.slice(start, start + 16);
  }, [dayOffset]);

  const timelineStartIdx = visibleDays[0]?.index ?? 0;

  return (
    <div
      id="workspace"
      className="relative max-w-[1180px] mx-auto rounded-[22px] bg-white workspace-window-shadow overflow-hidden"
    >
      {/* Top Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-black/[0.06] bg-[#FCFCFB]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-black/[0.12]" />
            <span className="w-2.5 h-2.5 rounded-full bg-black/[0.12]" />
            <span className="w-2.5 h-2.5 rounded-full bg-black/[0.12]" />
          </div>
          <div className="h-4 w-px bg-black/[0.08] hidden sm:block" />
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleCycleProject(-1)}
              className="p-1 rounded-md text-[#787880] hover:text-[#151517] hover:bg-black/[0.05] transition-colors"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#151517] whitespace-nowrap">
              <span className="w-5 h-5 rounded-full bg-[#151517] text-[#EFFF73] inline-flex items-center justify-center text-[10px] font-bold">
                {activeProject.name.charAt(0)}
              </span>
              {activeProject.name}
            </span>
            <button
              type="button"
              onClick={() => handleCycleProject(1)}
              className="p-1 rounded-md text-[#787880] hover:text-[#151517] hover:bg-black/[0.05] transition-colors"
              aria-label="Next project"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="hidden md:inline text-[12px] text-[#787880]">
            {activeProject.client}
          </span>
        </div>

        {/* Interactive View Switcher */}
        <div className="flex items-center gap-1 p-1 bg-[#F2F2EE] rounded-lg" role="tablist" aria-label="Workspace views">
          {(
            [
              { id: 'timeline', label: 'Timeline' },
              { id: 'files', label: `Files (${allProjectFiles.length})` },
              { id: 'notes', label: 'Notes' },
              { id: 'convo', label: `Convo (${projectMessages.length})` },
            ] as { id: WorkspaceView; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeView === tab.id}
              onClick={() => setActiveView(tab.id)}
              className={`px-3 py-1 rounded-md text-[12px] font-medium transition-all whitespace-nowrap shrink-0 ${
                activeView === tab.id
                  ? 'bg-white text-[#151517] shadow-sm'
                  : 'text-[#57575e] hover:text-[#151517]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right Controls */}
        <div className="hidden sm:flex items-center gap-2">
          {activeView === 'timeline' && (
            <div className="flex items-center border border-black/[0.08] rounded-lg bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setDayOffset((d) => Math.max(0, d - 1))}
                className="px-2 py-1 text-[#57575e] hover:bg-black/[0.04] hover:text-[#151517]"
                aria-label="Pan timeline earlier"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDayOffset(0)}
                className="px-2.5 py-1 text-[11px] font-medium text-[#151517] border-x border-black/[0.08] hover:bg-black/[0.04]"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setDayOffset((d) => Math.min(4, d + 1))}
                className="px-2 py-1 text-[#57575e] hover:bg-black/[0.04] hover:text-[#151517]"
                aria-label="Pan timeline later"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => setShowNewTaskForm((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#151517] text-white px-3 py-1.5 text-[12px] font-medium hover:bg-[#2a2a2e] transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Task
          </button>
        </div>
      </div>

      {/* Inline New Task Composer */}
      {showNewTaskForm && (
        <form
          onSubmit={handleCreateTask}
          className="flex flex-wrap items-center gap-3 px-5 py-3 bg-[#F8FBE2] border-b border-black/[0.07] animate-modal"
        >
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Task name (e.g. Packaging Review)"
            className="flex-1 min-w-[200px] rounded-lg border border-black/15 bg-white px-3 py-1.5 text-[13px] text-[#151517] placeholder:text-[#787880] focus:outline-none focus:ring-2 focus:ring-[#151517]"
            autoFocus
          />
          <select
            value={newTaskPhase}
            onChange={(e) => setNewTaskPhase(e.target.value as PhaseName)}
            className="rounded-lg border border-black/15 bg-white px-2.5 py-1.5 text-[13px] text-[#151517]"
          >
            <option value="Design">Design</option>
            <option value="Concepting">Concepting</option>
            <option value="Production">Production</option>
          </select>
          <label className="inline-flex items-center gap-1.5 text-[12px] text-[#57575e]">
            Day
            <input
              type="number"
              min={0}
              max={16}
              value={newTaskStart}
              onChange={(e) => setNewTaskStart(Number(e.target.value))}
              className="w-14 rounded-lg border border-black/15 bg-white px-2 py-1 text-[13px] font-mono tabular-nums"
            />
          </label>
          <label className="inline-flex items-center gap-1.5 text-[12px] text-[#57575e]">
            Span
            <input
              type="number"
              min={2}
              max={10}
              value={newTaskDuration}
              onChange={(e) => setNewTaskDuration(Number(e.target.value))}
              className="w-14 rounded-lg border border-black/15 bg-white px-2 py-1 text-[13px] font-mono tabular-nums"
            />
          </label>
          <button
            type="submit"
            className="rounded-lg bg-[#151517] text-white px-3.5 py-1.5 text-[12px] font-medium hover:bg-[#2a2a2e]"
          >
            Place on Timeline
          </button>
          <button
            type="button"
            onClick={() => setShowNewTaskForm(false)}
            className="p-1.5 text-[#57575e] hover:text-[#151517]"
            aria-label="Cancel new task"
          >
            <X className="w-4 h-4" />
          </button>
        </form>
      )}

      {/* Workspace Body */}
      <div className="flex flex-col md:flex-row min-h-[380px] relative">
        {/* Left Phase Sidebar */}
        <aside className="w-full md:w-[215px] shrink-0 border-b md:border-b-0 md:border-r border-black/[0.06] bg-white p-3.5">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[11px] font-semibold text-[#787880]">Phases</span>
            {phaseFilter !== 'All' && (
              <button
                type="button"
                onClick={() => setPhaseFilter('All')}
                className="text-[11px] font-medium text-[#151517] underline underline-offset-2"
              >
                Show all
              </button>
            )}
          </div>

          <div className="flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            <button
              type="button"
              onClick={() => setPhaseFilter('All')}
              className={`text-left px-3 py-2.5 rounded-xl transition-colors shrink-0 ${
                phaseFilter === 'All'
                  ? 'bg-[#F5F5F2] text-[#151517]'
                  : 'hover:bg-[#F8F8F6] text-[#57575e]'
              }`}
            >
              <div className="text-[13px] font-semibold leading-tight">All Phases</div>
              <div className="text-[11px] text-[#787880] mt-1 tabular-nums">
                {projectTasks.length} tasks · {allProjectFiles.length} files
              </div>
            </button>

            {phaseSummaries.map(({ phase, taskCount, fileCount }) => (
              <button
                key={phase}
                type="button"
                onClick={() => setPhaseFilter(phase)}
                className={`text-left px-3 py-2.5 rounded-xl transition-colors shrink-0 ${
                  phaseFilter === phase
                    ? 'bg-[#F5F5F2] text-[#151517]'
                    : 'hover:bg-[#F8F8F6] text-[#57575e]'
                }`}
              >
                <div className="text-[13px] font-semibold leading-tight">{phase}</div>
                <div className="text-[11px] text-[#787880] mt-1 inline-flex items-center gap-1 tabular-nums">
                  <FolderOpen className="w-3 h-3" aria-hidden="true" />
                  {fileCount} Files · {taskCount} Tasks
                </div>
              </button>
            ))}
          </div>

          <div className="hidden md:block mt-6 pt-4 border-t border-black/[0.06] px-1">
            <p className="text-[11px] font-medium text-[#787880] mb-2">Projects</p>
            <div className="space-y-1">
              {PROJECTS.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    setSelectedProjectId(proj.id);
                    setSelectedTaskId(null);
                    setPhaseFilter('All');
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[12px] transition-colors flex items-center justify-between ${
                    proj.id === selectedProjectId
                      ? 'bg-[#151517] text-white font-medium'
                      : 'text-[#57575e] hover:bg-black/[0.04]'
                  }`}
                >
                  <span className="truncate">{proj.name}</span>
                  <span
                    className={`text-[10px] ${
                      proj.id === selectedProjectId ? 'text-[#EFFF73]' : 'text-[#787880]'
                    }`}
                  >
                    {proj.milestoneLabel}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Interactive Surface */}
        <div className="flex-1 min-w-0 bg-white overflow-hidden">
          {activeView === 'timeline' && (
            <div className="overflow-x-auto no-scrollbar">
              <div style={{ minWidth: `${visibleDays.length * DAY_COL_WIDTH}px` }}>
                {/* Date Columns Header */}
                <div className="grid border-b border-black/[0.07] bg-[#FCFCFB]" style={{ gridTemplateColumns: `repeat(${visibleDays.length}, ${DAY_COL_WIDTH}px)` }}>
                  {visibleDays.map((day) => (
                    <div
                      key={day.index}
                      className={`h-11 flex items-center justify-center border-r border-black/[0.04] text-[11px] font-mono tabular-nums ${
                        day.weekend ? 'text-[#9e9ea6]' : 'text-[#6c6c75]'
                      }`}
                    >
                      {day.today ? (
                        <span className="px-2 py-0.5 rounded-full bg-[#151517] text-white font-sans font-semibold text-[11px]">
                          {day.label}
                        </span>
                      ) : (
                        <span>{day.label}</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Timeline Grid & Task Bars */}
                <div className="relative min-h-[340px]">
                  {/* Vertical Grid Lines */}
                  <div
                    className="absolute inset-0 grid pointer-events-none"
                    style={{ gridTemplateColumns: `repeat(${visibleDays.length}, ${DAY_COL_WIDTH}px)` }}
                  >
                    {visibleDays.map((day) => (
                      <div
                        key={day.index}
                        className={`border-r border-black/[0.045] h-full ${
                          day.weekend ? 'bg-[#FBFBF9]' : ''
                        }`}
                      />
                    ))}
                  </div>

                  {/* Today Indicator Vertical Line */}
                  {7 >= timelineStartIdx && 7 < timelineStartIdx + visibleDays.length && (
                    <div
                      className="absolute top-0 bottom-0 w-[1.5px] bg-[#151517]/75 z-10 pointer-events-none"
                      style={{
                        left: `${(7 - timelineStartIdx + 0.5) * DAY_COL_WIDTH}px`,
                      }}
                    />
                  )}

                  {/* Milestone Marker */}
                  {activeProject.milestoneDay >= timelineStartIdx &&
                    activeProject.milestoneDay < timelineStartIdx + visibleDays.length && (
                      <div
                        className="absolute top-2.5 z-10 -translate-x-1/2 pointer-events-none"
                        style={{
                          left: `${(activeProject.milestoneDay - timelineStartIdx + 0.5) * DAY_COL_WIDTH}px`,
                        }}
                      >
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#151517] text-[#EFFF73] text-[10px] font-semibold whitespace-nowrap shadow-sm">
                          {activeProject.milestoneLabel}
                        </span>
                      </div>
                    )}

                  {/* Task Lanes */}
                  <div className="relative pt-11 pb-8 space-y-5 z-20">
                    {visibleTasks.map((task) => {
                      const leftPx = (task.startDay - timelineStartIdx) * DAY_COL_WIDTH;
                      const widthPx = task.duration * DAY_COL_WIDTH;
                      const isSelected = task.id === selectedTaskId;

                      return (
                        <div key={task.id} className="relative h-11">
                          <div
                            style={{
                              left: `${leftPx}px`,
                              width: `${widthPx}px`,
                            }}
                            onClick={() => setSelectedTaskId(task.id)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedTaskId(task.id);
                              }
                            }}
                            className={`absolute top-0 h-11 rounded-full px-2.5 flex items-center justify-between gap-2 transition-all cursor-pointer select-none ${
                              isSelected
                                ? 'bg-[#F3FF96] ring-1 ring-[#151517] shadow-md'
                                : task.completed
                                  ? 'bg-[#F6F6F3] ring-1 ring-black/[0.08] hover:ring-black/25'
                                  : 'bg-white ring-1 ring-black/[0.12] hover:ring-black/30 shadow-[0_2px_10px_rgba(21,21,23,0.05)]'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleComplete(task.id);
                                }}
                                aria-label={`Mark ${task.title} ${task.completed ? 'incomplete' : 'complete'}`}
                                className={`w-6 h-6 rounded-full shrink-0 inline-flex items-center justify-center border transition-colors ${
                                  task.completed
                                    ? 'bg-[#151517] border-[#151517] text-[#EFFF73]'
                                    : 'border-black/20 bg-white hover:border-[#151517]'
                                }`}
                              >
                                {task.completed && <Check className="w-3.5 h-3.5" />}
                              </button>
                              <span
                                className={`text-[13px] font-medium truncate ${
                                  task.completed
                                    ? 'text-[#6c6c75] line-through'
                                    : 'text-[#151517]'
                                }`}
                              >
                                {task.title}
                              </span>
                            </div>

                            {/* Assignee Avatar Stack */}
                            <div className="flex items-center -space-x-1.5 shrink-0">
                              {task.assignees.map((memberId) => {
                                const member = TEAM_MEMBERS[memberId];
                                return (
                                  <span
                                    key={member.id}
                                    title={`${member.name} · ${member.role}`}
                                    style={{ backgroundColor: member.bg, color: member.fg }}
                                    className="w-6 h-6 rounded-full text-[9px] font-bold inline-flex items-center justify-center ring-2 ring-white"
                                  >
                                    {member.initials}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {visibleTasks.length === 0 && (
                      <div className="px-6 py-10 text-center text-[13px] text-[#787880]">
                        No tasks in this phase yet. Use <span className="font-medium text-[#151517]">Add Task</span> to place one on the timeline.
                      </div>
                    )}
                  </div>
                </div>

                {/* Quiet Interactive Hint Row */}
                <div className="px-5 py-2.5 border-t border-black/[0.05] bg-[#FCFCFB] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#787880]">
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                    Click any bar to inspect files, shift dates, or add comments.
                  </span>
                  <span className="tabular-nums">
                    {projectTasks.filter((t) => t.completed).length} of {projectTasks.length} completed
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeView === 'files' && (
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[15px] font-semibold text-[#151517]">
                  Attached Files · {activeProject.name}
                </h3>
                <span className="text-[12px] text-[#787880] tabular-nums">
                  {allProjectFiles.length} total items
                </span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {allProjectFiles.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => {
                      setSelectedTaskId(file.taskId);
                    }}
                    className="text-left p-4 rounded-xl border border-black/[0.08] hover:border-black/25 bg-[#FCFCFB] hover:bg-white transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="w-9 h-9 rounded-lg bg-[#F0F0EC] inline-flex items-center justify-center shrink-0">
                        {fileTypeIcon(file.type)}
                      </span>
                      <span className="text-[11px] font-mono text-[#787880]">
                        {file.version}
                      </span>
                    </div>
                    <p className="mt-3 text-[13px] font-semibold text-[#151517] truncate">
                      {file.name}
                    </p>
                    <p className="mt-1 text-[11px] text-[#787880] truncate">
                      {file.phase} · {file.taskTitle}
                    </p>
                    <p className="mt-2 text-[11px] text-[#787880] font-mono tabular-nums">
                      {file.size} · {file.updated}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeView === 'notes' && (
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-[15px] font-semibold text-[#151517]">
                    Project Brief · {activeProject.name}
                  </h3>
                  <p className="text-[12px] text-[#787880]">
                    Editable live brief synced to {activeProject.milestoneLabel}
                  </p>
                </div>
                <span className="text-[11px] text-[#787880]">Auto-saved locally</span>
              </div>
              <textarea
                value={briefs[selectedProjectId] ?? ''}
                onChange={(e) =>
                  setBriefs((prev) => ({
                    ...prev,
                    [selectedProjectId]: e.target.value,
                  }))
                }
                rows={8}
                className="w-full rounded-xl border border-black/[0.1] bg-[#FCFCFB] p-4 text-[14px] leading-relaxed text-[#151517] focus:outline-none focus:ring-2 focus:ring-[#151517] resize-none"
                aria-label="Project brief editor"
              />
            </div>
          )}

          {activeView === 'convo' && (
            <div className="p-5 sm:p-6 flex flex-col h-[380px]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[15px] font-semibold text-[#151517] inline-flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  Project Conversation
                </h3>
                <span className="text-[12px] text-[#787880]">
                  {projectMessages.length} updates
                </span>
              </div>
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {projectMessages.map((msg) => {
                  const member = TEAM_MEMBERS[msg.authorId];
                  return (
                    <div key={msg.id} className="p-3.5 rounded-xl bg-[#F8F8F6] border border-black/[0.05]">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            style={{ backgroundColor: member.bg, color: member.fg }}
                            className="w-6 h-6 rounded-full text-[9px] font-bold inline-flex items-center justify-center"
                          >
                            {member.initials}
                          </span>
                          <span className="text-[13px] font-semibold text-[#151517]">
                            {member.name}
                          </span>
                          <span className="text-[11px] text-[#787880]">· {msg.tag}</span>
                        </div>
                        <span className="text-[11px] text-[#787880] font-mono tabular-nums">
                          {msg.time}
                        </span>
                      </div>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#3a3a40]">
                        {msg.text}
                      </p>
                    </div>
                  );
                })}
              </div>
              <form onSubmit={handleSendConvo} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={convoDraft}
                  onChange={(e) => setConvoDraft(e.target.value)}
                  placeholder="Write a quick update to the project thread..."
                  className="flex-1 rounded-full border border-black/15 px-4 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#151517]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#151517] text-white px-4 py-2 text-[13px] font-medium hover:bg-[#2a2a2e]"
                >
                  Send
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Slide-Over Task Detail Drawer */}
        {selectedTask && (
          <div className="w-full md:w-[330px] shrink-0 border-t md:border-t-0 md:border-l border-black/[0.08] bg-[#FCFCFB] p-5 flex flex-col max-h-[520px] md:max-h-none overflow-y-auto animate-drawer">
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-black/[0.06]">
              <div>
                <p className="text-[11px] font-medium text-[#787880]">
                  {selectedTask.phase} · {activeProject.name}
                </p>
                <h4 className="text-[16px] font-bold text-[#151517] mt-0.5 leading-snug">
                  {selectedTask.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTaskId(null)}
                className="p-1 rounded-md text-[#787880] hover:text-[#151517] hover:bg-black/[0.05]"
                aria-label="Close task drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Schedule Controls */}
            <div className="py-3.5 border-b border-black/[0.06] space-y-2.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-[#57575e]">Status</span>
                <button
                  type="button"
                  onClick={() => handleToggleComplete(selectedTask.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    selectedTask.completed
                      ? 'bg-[#151517] text-[#EFFF73]'
                      : 'bg-black/[0.06] text-[#151517] hover:bg-black/[0.12]'
                  }`}
                >
                  {selectedTask.completed ? 'Completed' : 'In Progress'}
                </button>
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-[#57575e]">Shift dates</span>
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleShiftTask(selectedTask.id, -1)}
                    className="px-2 py-1 rounded-md border border-black/10 bg-white hover:bg-black/[0.04] font-mono text-[11px]"
                  >
                    ← 1d
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShiftTask(selectedTask.id, 1)}
                    className="px-2 py-1 rounded-md border border-black/10 bg-white hover:bg-black/[0.04] font-mono text-[11px]"
                  >
                    +1d →
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-[#57575e]">Duration</span>
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleShiftTask(selectedTask.id, 0, -1)}
                    className="px-2 py-1 rounded-md border border-black/10 bg-white hover:bg-black/[0.04] font-mono text-[11px]"
                  >
                    −1d
                  </button>
                  <span className="w-10 text-center font-mono tabular-nums text-[11px] text-[#151517]">
                    {selectedTask.duration}d
                  </span>
                  <button
                    type="button"
                    onClick={() => handleShiftTask(selectedTask.id, 0, 1)}
                    className="px-2 py-1 rounded-md border border-black/10 bg-white hover:bg-black/[0.04] font-mono text-[11px]"
                  >
                    +1d
                  </button>
                </div>
              </div>
            </div>

            {/* Editable Task Note */}
            <div className="py-3.5 border-b border-black/[0.06]">
              <label
                htmlFor="task-note-input"
                className="block text-[11px] font-semibold text-[#787880] mb-1.5"
              >
                Notes
              </label>
              <textarea
                id="task-note-input"
                value={selectedTask.note}
                onChange={(e) => handleUpdateTaskNote(selectedTask.id, e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-black/10 bg-white p-2.5 text-[12.5px] leading-relaxed text-[#151517] focus:outline-none focus:ring-2 focus:ring-[#151517] resize-none"
              />
            </div>

            {/* Files */}
            {selectedTask.files.length > 0 && (
              <div className="py-3.5 border-b border-black/[0.06]">
                <p className="text-[11px] font-semibold text-[#787880] mb-2">
                  Attached Files ({selectedTask.files.length})
                </p>
                <div className="space-y-1.5">
                  {selectedTask.files.map((f) => (
                    <div
                      key={f.id}
                      className="flex items-center justify-between gap-2 p-2 rounded-lg bg-white border border-black/[0.06]"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {fileTypeIcon(f.type)}
                        <span className="text-[12px] font-medium text-[#151517] truncate">
                          {f.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[#787880] shrink-0">
                        {f.version}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Task Comments */}
            <div className="pt-3.5 flex-1 flex flex-col">
              <p className="text-[11px] font-semibold text-[#787880] mb-2">
                Comments ({selectedTask.comments.length})
              </p>
              <div className="space-y-2 mb-3">
                {selectedTask.comments.map((c) => {
                  const m = TEAM_MEMBERS[c.authorId];
                  return (
                    <div key={c.id} className="p-2.5 rounded-lg bg-white border border-black/[0.06]">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-[#151517]">{m.name}</span>
                        <span className="text-[#787880] font-mono">{c.time}</span>
                      </div>
                      <p className="text-[12px] text-[#45454c] mt-1 leading-relaxed">
                        {c.text}
                      </p>
                    </div>
                  );
                })}
              </div>
              <form onSubmit={handleAddTaskComment} className="mt-auto flex gap-1.5">
                <input
                  type="text"
                  value={commentDraft}
                  onChange={(e) => setCommentDraft(e.target.value)}
                  placeholder="Add comment..."
                  className="flex-1 min-w-0 rounded-full border border-black/15 bg-white px-3 py-1.5 text-[12px] focus:outline-none focus:ring-2 focus:ring-[#151517]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#151517] text-white px-3 py-1.5 text-[12px] font-medium hover:bg-[#2a2a2e] shrink-0"
                >
                  Post
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
