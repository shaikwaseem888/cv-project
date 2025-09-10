import { useState } from 'react';
import { CustomSection, CustomSectionContent } from '@shared/schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Trash2, Edit, GripVertical, List, FileText, Briefcase, FolderOpen } from 'lucide-react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

interface SectionManagerProps {
  sections: CustomSection[];
  onSectionsChange: (sections: CustomSection[]) => void;
  isEditing: boolean;
}

const CONTENT_TYPE_ICONS = {
  text: FileText,
  list: List,
  experience: Briefcase,
  project: FolderOpen,
};

const CONTENT_TYPE_LABELS = {
  text: 'Text Block',
  list: 'List Items',
  experience: 'Work Experience',
  project: 'Project Details',
};

export function SectionManager({ sections, onSectionsChange, isEditing }: SectionManagerProps) {
  const [newSectionName, setNewSectionName] = useState('');
  const [isAddingSectionOpen, setIsAddingSectionOpen] = useState(false);
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [editingContentId, setEditingContentId] = useState<string | null>(null);

  const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  const addSection = () => {
    if (!newSectionName.trim()) return;

    const newSection: CustomSection = {
      id: generateId(),
      name: newSectionName.trim(),
      order: sections.length,
      content: [],
    };

    onSectionsChange([...sections, newSection]);
    setNewSectionName('');
    setIsAddingSectionOpen(false);
  };

  const deleteSection = (sectionId: string) => {
    onSectionsChange(sections.filter(s => s.id !== sectionId));
  };

  const updateSectionName = (sectionId: string, newName: string) => {
    onSectionsChange(
      sections.map(s => 
        s.id === sectionId ? { ...s, name: newName } : s
      )
    );
    setEditingSectionId(null);
  };

  const addContent = (sectionId: string, type: CustomSectionContent['type']) => {
    const defaultData = {
      text: { content: '' },
      list: { items: [''] },
      experience: { title: '', company: '', duration: '', description: '' },
      project: { title: '', description: '', technologies: '', url: '' },
    };

    const newContent: CustomSectionContent = {
      id: generateId(),
      type,
      data: defaultData[type],
    };

    onSectionsChange(
      sections.map(s => 
        s.id === sectionId 
          ? { ...s, content: [...s.content, newContent] }
          : s
      )
    );
  };

  const updateContent = (sectionId: string, contentId: string, data: any) => {
    onSectionsChange(
      sections.map(s => 
        s.id === sectionId 
          ? {
              ...s,
              content: s.content.map(c => 
                c.id === contentId ? { ...c, data } : c
              )
            }
          : s
      )
    );
  };

  const deleteContent = (sectionId: string, contentId: string) => {
    onSectionsChange(
      sections.map(s => 
        s.id === sectionId 
          ? { ...s, content: s.content.filter(c => c.id !== contentId) }
          : s
      )
    );
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const reorderedSections = Array.from(sections);
    const [reorderedItem] = reorderedSections.splice(result.source.index, 1);
    reorderedSections.splice(result.destination.index, 0, reorderedItem);

    // Update order values
    const updatedSections = reorderedSections.map((section, index) => ({
      ...section,
      order: index,
    }));

    onSectionsChange(updatedSections);
  };

  const renderContentEditor = (sectionId: string, content: CustomSectionContent) => {
    const { type, data } = content;

    switch (type) {
      case 'text':
        return (
          <div className="space-y-2">
            <Label>Content</Label>
            <Textarea
              value={data.content || ''}
              onChange={(e) => updateContent(sectionId, content.id, { ...data, content: e.target.value })}
              placeholder="Enter your text content..."
              rows={4}
            />
          </div>
        );

      case 'list':
        return (
          <div className="space-y-2">
            <Label>List Items</Label>
            <Textarea
              value={(data.items || ['']).join('\n')}
              onChange={(e) => updateContent(sectionId, content.id, { 
                ...data, 
                items: e.target.value.split('\n').filter(item => item.trim()) 
              })}
              placeholder="Enter list items (one per line)"
              rows={4}
            />
          </div>
        );

      case 'experience':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Job Title</Label>
                <Input
                  value={data.title || ''}
                  onChange={(e) => updateContent(sectionId, content.id, { ...data, title: e.target.value })}
                  placeholder="Job Title"
                />
              </div>
              <div>
                <Label>Company</Label>
                <Input
                  value={data.company || ''}
                  onChange={(e) => updateContent(sectionId, content.id, { ...data, company: e.target.value })}
                  placeholder="Company Name"
                />
              </div>
            </div>
            <div>
              <Label>Duration</Label>
              <Input
                value={data.duration || ''}
                onChange={(e) => updateContent(sectionId, content.id, { ...data, duration: e.target.value })}
                placeholder="e.g., Jan 2020 - Present"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={data.description || ''}
                onChange={(e) => updateContent(sectionId, content.id, { ...data, description: e.target.value })}
                placeholder="Describe your role and achievements..."
                rows={3}
              />
            </div>
          </div>
        );

      case 'project':
        return (
          <div className="space-y-4">
            <div>
              <Label>Project Title</Label>
              <Input
                value={data.title || ''}
                onChange={(e) => updateContent(sectionId, content.id, { ...data, title: e.target.value })}
                placeholder="Project Name"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={data.description || ''}
                onChange={(e) => updateContent(sectionId, content.id, { ...data, description: e.target.value })}
                placeholder="Describe your project..."
                rows={3}
              />
            </div>
            <div>
              <Label>Technologies</Label>
              <Input
                value={data.technologies || ''}
                onChange={(e) => updateContent(sectionId, content.id, { ...data, technologies: e.target.value })}
                placeholder="React, Node.js, PostgreSQL"
              />
            </div>
            <div>
              <Label>URL (Optional)</Label>
              <Input
                value={data.url || ''}
                onChange={(e) => updateContent(sectionId, content.id, { ...data, url: e.target.value })}
                placeholder="https://project-url.com"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isEditing) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Custom Sections</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Create and manage your own CV sections with custom content
            </p>
          </div>
          <Dialog open={isAddingSectionOpen} onOpenChange={setIsAddingSectionOpen}>
            <DialogTrigger asChild>
              <Button size="sm" data-testid="button-add-section">
                <Plus className="mr-2 h-4 w-4" />
                Add Section
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Section</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Section Name</Label>
                  <Input
                    value={newSectionName}
                    onChange={(e) => setNewSectionName(e.target.value)}
                    placeholder="e.g., Languages, Hobbies, Volunteer Work"
                    onKeyDown={(e) => e.key === 'Enter' && addSection()}
                    data-testid="input-section-name"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddingSectionOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={addSection} data-testid="button-create-section">
                    Create Section
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {sections.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <FolderOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No custom sections yet. Click "Add Section" to create your first custom section.</p>
          </div>
        ) : (
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="sections">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                  {sections.map((section, index) => (
                    <Draggable key={section.id} draggableId={section.id} index={index}>
                      {(provided, snapshot) => (
                        <Card
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`${snapshot.isDragging ? 'shadow-lg' : ''}`}
                        >
                          <CardHeader className="pb-3">
                            <div className="flex items-center gap-3">
                              <div {...provided.dragHandleProps}>
                                <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                              </div>
                              
                              {editingSectionId === section.id ? (
                                <Input
                                  value={section.name}
                                  onChange={(e) => onSectionsChange(
                                    sections.map(s => 
                                      s.id === section.id ? { ...s, name: e.target.value } : s
                                    )
                                  )}
                                  onBlur={() => setEditingSectionId(null)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      setEditingSectionId(null);
                                    }
                                  }}
                                  autoFocus
                                  className="flex-1"
                                />
                              ) : (
                                <h3 
                                  className="font-medium flex-1 cursor-pointer"
                                  onClick={() => setEditingSectionId(section.id)}
                                >
                                  {section.name}
                                </h3>
                              )}

                              <div className="flex items-center gap-2">
                                <Select
                                  onValueChange={(value) => addContent(section.id, value as CustomSectionContent['type'])}
                                >
                                  <SelectTrigger className="w-40 h-8">
                                    <SelectValue placeholder="Add content" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {Object.entries(CONTENT_TYPE_LABELS).map(([type, label]) => {
                                      const Icon = CONTENT_TYPE_ICONS[type as keyof typeof CONTENT_TYPE_ICONS];
                                      return (
                                        <SelectItem key={type} value={type}>
                                          <div className="flex items-center gap-2">
                                            <Icon className="h-4 w-4" />
                                            {label}
                                          </div>
                                        </SelectItem>
                                      );
                                    })}
                                  </SelectContent>
                                </Select>

                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => setEditingSectionId(section.id)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>

                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => deleteSection(section.id)}
                                  data-testid={`button-delete-section-${section.id}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardHeader>

                          {section.content.length > 0 && (
                            <CardContent className="pt-0">
                              <div className="space-y-4">
                                {section.content.map((content) => {
                                  const Icon = CONTENT_TYPE_ICONS[content.type];
                                  return (
                                    <div key={content.id} className="border rounded-lg p-4">
                                      <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-2 text-sm font-medium">
                                          <Icon className="h-4 w-4" />
                                          {CONTENT_TYPE_LABELS[content.type]}
                                        </div>
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          onClick={() => deleteContent(section.id, content.id)}
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </Button>
                                      </div>
                                      {renderContentEditor(section.id, content)}
                                    </div>
                                  );
                                })}
                              </div>
                            </CardContent>
                          )}
                        </Card>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </CardContent>
    </Card>
  );
}