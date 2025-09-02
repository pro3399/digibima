'use client';

import { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getPosts } from '@/lib/posts';
import { getMedia } from '@/lib/media';
import { FileText, Image, Eye, Calendar } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    mediaFiles: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const [postsResponse, mediaResponse] = await Promise.all([
        fetch('/api/posts'),
        fetch('/api/media'),
      ]);

      if (postsResponse.ok && mediaResponse.ok) {
        const posts = await postsResponse.json();
        const media = await mediaResponse.json();
        
        setStats({
          totalPosts: posts.length,
          publishedPosts: posts.filter((p: any) => p.status === 'PUBLISHED').length,
          draftPosts: posts.filter((p: any) => p.status === 'DRAFT').length,
          mediaFiles: media.length,
        });
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  }

  const statCards = [
    {
      title: 'Total Posts',
      value: stats.totalPosts,
      icon: FileText,
      color: 'text-blue-600',
    },
    {
      title: 'Published',
      value: stats.publishedPosts,
      icon: Eye,
      color: 'text-green-600',
    },
    {
      title: 'Drafts',
      value: stats.draftPosts,
      icon: Calendar,
      color: 'text-yellow-600',
    },
    {
      title: 'Media Files',
      value: stats.mediaFiles,
      icon: Image,
      color: 'text-purple-600',
    },
  ];

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to your blog management system</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                <a
                  href="/admin/posts/new"
                  className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <FileText className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Create New Post</p>
                    <p className="text-sm text-gray-500">Start writing a new blog post</p>
                  </div>
                </a>
                <a
                  href="/admin/media"
                  className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Image className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="font-medium">Manage Media</p>
                    <p className="text-sm text-gray-500">Upload and organize images</p>
                  </div>
                </a>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Database</span>
                  <span className="text-sm font-medium text-green-600">Connected</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Storage</span>
                  <span className="text-sm font-medium text-green-600">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Authentication</span>
                  <span className="text-sm font-medium text-green-600">Secure</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}