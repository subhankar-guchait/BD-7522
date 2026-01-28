"use client";

import React, { useEffect, useState } from "react";

interface GitHubCommit {
  id: number;
  repository_name: string;
  commit_id: string;
  message: string;
  url: string;
  author: {
    name: string;
    date: string;
    username: string;
  };
}

export default function WebhookDashboard() {
  const [commits, setCommits] = useState<GitHubCommit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/webhook-handler/commit-histories")
      .then((res) => res.json())
      .then((data) => {
        setCommits(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching commits:", err));
  }, []);

  if (loading)
    return <div className="p-10 text-center">Loading commits...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">GitHub Activity</h1>
          <p className="text-gray-600">
            Recent repository updates via Webhooks
          </p>
        </header>

        <div className="space-y-4">
          {commits.map((commit) => (
            <div
              key={commit.commit_id}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-semibold text-blue-600">
                    {commit.repository_name}
                  </h2>
                  <p className="text-gray-800 mt-1 font-medium">
                    {commit.message}
                  </p>
                </div>
                <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-500">
                  {commit.commit_id.substring(0, 7)}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-700">
                    {commit.author.name}
                  </span>
                  <span>•</span>
                  <span>{new Date(commit.author.date).toLocaleString()}</span>
                </div>
                <a
                  href={commit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline font-medium"
                >
                  View Commit →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
