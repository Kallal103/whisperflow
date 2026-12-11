"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import Sidebar from "@/components/sidebar";

type Member = {
  name: string;
  email: string;
  role: "Admin" | "Member";
  status: "Active" | "Invited";
  captures: number;
};

type SharedTemplate = {
  id: string;
  name: string;
  fields: string[];
};

const SEED_MEMBERS: Member[] = [
  { name: "Sarah Chen", email: "sarah@company.com", role: "Admin", status: "Active", captures: 45 },
  { name: "Alex Rivera", email: "alex@company.com", role: "Member", status: "Active", captures: 32 },
  { name: "Jordan Kim", email: "jordan@company.com", role: "Member", status: "Active", captures: 28 },
  { name: "Casey Morgan", email: "casey@company.com", role: "Member", status: "Invited", captures: 0 },
];

const SEED_TEMPLATES: SharedTemplate[] = [
  { id: "t1", name: "Log Sales Call", fields: ["Client Name", "Call Duration", "Outcome", "Next Steps"] },
  { id: "t2", name: "Customer Feedback", fields: ["Customer", "Sentiment", "Topic", "Action Items"] },
];

export default function TeamPage() {
  const { user, updateUser } = useAuth();

  const [teamName, setTeamName] = useState("");
  const [teamCreated, setTeamCreated] = useState(false);
  const [storedTeamName, setStoredTeamName] = useState("");
  const [members, setMembers] = useState<Member[]>([]);
  const [templates, setTemplates] = useState<SharedTemplate[]>([]);
  const [inviteEmail, setInviteEmail] = useState("");
  const [linkCopied, setLinkCopied] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState("");
  const [newTemplateFields, setNewTemplateFields] = useState("");

  // Load team state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("whisperflow_team");
    if (saved) {
      const data = JSON.parse(saved);
      setStoredTeamName(data.name);
      setMembers(data.members || SEED_MEMBERS);
      setTemplates(data.templates || SEED_TEMPLATES);
      setTeamCreated(true);
    }
  }, []);

  const handleCreateTeam = () => {
    if (!teamName.trim()) return;
    const data = {
      name: teamName.trim(),
      members: SEED_MEMBERS,
      templates: SEED_TEMPLATES,
    };
    localStorage.setItem("whisperflow_team", JSON.stringify(data));
    setStoredTeamName(data.name);
    setMembers(data.members);
    setTemplates(data.templates);
    setTeamCreated(true);
    updateUser({ team: teamName.trim(), plan: "team" });
  };

  const handleInvite = () => {
    if (!inviteEmail.trim()) return;
    const newMember: Member = {
      name: inviteEmail.split("@")[0],
      email: inviteEmail.trim(),
      role: "Member",
      status: "Invited",
      captures: 0,
    };
    const updated = [...members, newMember];
    setMembers(updated);
    setInviteEmail("");
    const saved = JSON.parse(localStorage.getItem("whisperflow_team") || "{}");
    localStorage.setItem("whisperflow_team", JSON.stringify({ ...saved, members: updated }));
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://whisperflow.app/invite/abc123-team-link");
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const handleRemoveMember = (email: string) => {
    const updated = members.filter((m) => m.email !== email);
    setMembers(updated);
    const saved = JSON.parse(localStorage.getItem("whisperflow_team") || "{}");
    localStorage.setItem("whisperflow_team", JSON.stringify({ ...saved, members: updated }));
  };

  const handleChangeRole = (email: string, newRole: "Admin" | "Member") => {
    const updated = members.map((m) => (m.email === email ? { ...m, role: newRole } : m));
    setMembers(updated);
    const saved = JSON.parse(localStorage.getItem("whisperflow_team") || "{}");
    localStorage.setItem("whisperflow_team", JSON.stringify({ ...saved, members: updated }));
  };

  const handleCreateTemplate = () => {
    if (!newTemplateName.trim()) return;
    const fields = newTemplateFields
      .split(",")
      .map((f) => f.trim())
      .filter(Boolean);
    const newTemplate: SharedTemplate = {
      id: `t${Date.now()}`,
      name: newTemplateName.trim(),
      fields,
    };
    const updated = [...templates, newTemplate];
    setTemplates(updated);
    setNewTemplateName("");
    setNewTemplateFields("");
    setShowTemplateModal(false);
    const saved = JSON.parse(localStorage.getItem("whisperflow_team") || "{}");
    localStorage.setItem("whisperflow_team", JSON.stringify({ ...saved, templates: updated }));
  };

  const getInitial = (name: string) => name.charAt(0).toUpperCase();

  const avatarColors = ["bg-blue-600", "bg-emerald-600", "bg-purple-600", "bg-amber-600", "bg-rose-600", "bg-teal-600"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <main className="ml-64 min-w-0 p-8">
        {!teamCreated ? (
          /* ---- STATE 1: No team yet ---- */
          <div className="max-w-lg mx-auto mt-20">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <div className="text-center mb-6">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Create a Team</h2>
                <p className="text-gray-500 mt-2 text-sm">
                  Upgrade to Team plan ($25/seat/month) to collaborate with your team.
                  Share templates, track usage, and manage members all in one place.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="team-name" className="block text-sm font-medium text-gray-700 mb-1">
                    Team Name
                  </label>
                  <input
                    id="team-name"
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. Acme Sales Team"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                    onKeyDown={(e) => e.key === "Enter" && handleCreateTeam()}
                  />
                </div>
                <button
                  onClick={handleCreateTeam}
                  disabled={!teamName.trim()}
                  className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create Team
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ---- STATE 2: Team exists ---- */
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Team Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-gray-900">{storedTeamName}</h1>
                <span className="px-2.5 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                  Admin
                </span>
              </div>
              <span className="text-sm text-gray-500">
                {members.length} member{members.length !== 1 ? "s" : ""}
              </span>
            </div>

            {/* Invite Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Invite Members</h2>
              <div className="flex gap-3">
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@company.com"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                  onKeyDown={(e) => e.key === "Enter" && handleInvite()}
                />
                <button
                  onClick={handleInvite}
                  disabled={!inviteEmail.trim()}
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send Invite
                </button>
                <button
                  onClick={handleCopyLink}
                  className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  {linkCopied ? "Copied!" : "Copy invite link"}
                </button>
              </div>
            </div>

            {/* Member List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Members</h2>
              <div className="space-y-3">
                {members.map((member, idx) => (
                  <div
                    key={member.email}
                    className="flex items-center justify-between py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 ${avatarColors[idx % avatarColors.length]} rounded-full flex items-center justify-center text-white text-sm font-medium`}
                      >
                        {getInitial(member.name)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{member.name}</p>
                        <p className="text-xs text-gray-500">{member.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                          member.role === "Admin"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {member.role}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                          member.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {member.status === "Invited" ? "Invited (pending)" : member.status}
                      </span>
                      <span className="text-xs text-gray-500 w-32 text-right">
                        {member.captures} captures this month
                      </span>

                      {/* Admin actions */}
                      <div className="flex items-center gap-2 ml-2">
                        <select
                          value={member.role}
                          onChange={(e) => handleChangeRole(member.email, e.target.value as "Admin" | "Member")}
                          className="text-xs border border-gray-200 rounded px-2 py-1 text-gray-600 bg-white focus:ring-1 focus:ring-blue-500 outline-none"
                        >
                          <option value="Admin">Admin</option>
                          <option value="Member">Member</option>
                        </select>
                        <button
                          onClick={() => handleRemoveMember(member.email)}
                          className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shared Templates */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Shared Templates</h2>
                <button
                  onClick={() => setShowTemplateModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Create Template
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                  >
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">{template.name}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {template.fields.map((field) => (
                        <span
                          key={field}
                          className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          {field}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Stats */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Stats</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-3xl font-bold text-blue-600">105</p>
                  <p className="text-sm text-gray-500 mt-1">Total captures this month</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-lg font-bold text-gray-900">Sarah Chen</p>
                  <p className="text-sm text-gray-500 mt-1">Most active member</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-lg font-bold text-gray-900">CRM Update</p>
                  <p className="text-sm text-gray-500 mt-1">Most used action type</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Template Creation Modal */}
        {showTemplateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Create Template</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="template-name" className="block text-sm font-medium text-gray-700 mb-1">
                    Template Name
                  </label>
                  <input
                    id="template-name"
                    type="text"
                    value={newTemplateName}
                    onChange={(e) => setNewTemplateName(e.target.value)}
                    placeholder="e.g. Meeting Notes"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="template-fields" className="block text-sm font-medium text-gray-700 mb-1">
                    Fields (comma-separated)
                  </label>
                  <input
                    id="template-fields"
                    type="text"
                    value={newTemplateFields}
                    onChange={(e) => setNewTemplateFields(e.target.value)}
                    placeholder="e.g. Attendees, Summary, Action Items"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                  />
                </div>
                <div className="flex gap-3 justify-end">
                  <button
                    onClick={() => {
                      setShowTemplateModal(false);
                      setNewTemplateName("");
                      setNewTemplateFields("");
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateTemplate}
                    disabled={!newTemplateName.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Create
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
