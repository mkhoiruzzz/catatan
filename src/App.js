import React, { useState } from 'react';

export default function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Tambah catatan baru
  const addNote = () => {
    if (!title.trim() || !content.trim()) {
      alert('Judul dan isi catatan harus diisi!');
      return;
    }

    const newNote = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString()
    };

    setNotes([newNote, ...notes]);
    setTitle('');
    setContent('');
  };

  // Hapus catatan
  const deleteNote = (id) => {
    if (window.confirm('Yakin ingin menghapus catatan ini?')) {
      setNotes(notes.filter(note => note.id !== id));
    }
  };

  // Mulai edit
  const startEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  // Update catatan
  const updateNote = () => {
    if (!title.trim() || !content.trim()) {
      alert('Judul dan isi catatan harus diisi!');
      return;
    }

    setNotes(notes.map(note => 
      note.id === editingId 
        ? { ...note, title: title.trim(), content: content.trim() }
        : note
    ));
    
    setEditingId(null);
    setTitle('');
    setContent('');
  };

  // Batal edit
  const cancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
  };

  // Filter catatan
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Format tanggal
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f5f7fa',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: '600', 
            color: '#1a1a1a',
            margin: '0 0 8px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}>
            📝 Catatan
          </h1>
          <p style={{ color: '#666', margin: 0, fontSize: '15px' }}>
            Kelola catatan Anda dengan mudah
          </p>
        </div>

        {/* Form Section */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '12px', 
          padding: '24px',
          marginBottom: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            fontSize: '18px', 
            fontWeight: '600', 
            marginBottom: '20px',
            color: '#1a1a1a',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            ➕ {editingId ? 'Edit Catatan' : 'Tambah Catatan'}
          </h2>
          
          <input
            type="text"
            placeholder="Judul catatan..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '12px 16px', 
              border: '1px solid #e0e0e0', 
              borderRadius: '8px',
              fontSize: '15px',
              marginBottom: '12px',
              boxSizing: 'border-box',
              outline: 'none',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#4285f4'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          
          <textarea
            placeholder="Tulis catatan Anda di sini..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="4"
            style={{ 
              width: '100%', 
              padding: '12px 16px', 
              border: '1px solid #e0e0e0', 
              borderRadius: '8px',
              fontSize: '15px',
              marginBottom: '16px',
              boxSizing: 'border-box',
              resize: 'vertical',
              outline: 'none',
              fontFamily: 'inherit',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#4285f4'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />

          <div style={{ display: 'flex', gap: '12px' }}>
            {editingId ? (
              <>
                <button
                  onClick={updateNote}
                  style={{ 
                    flex: 1,
                    padding: '12px 24px', 
                    backgroundColor: '#34a853', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '8px',
                    fontSize: '15px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#2d8e47'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#34a853'}
                >
                  💾 Simpan Perubahan
                </button>
                <button
                  onClick={cancelEdit}
                  style={{ 
                    flex: 1,
                    padding: '12px 24px', 
                    backgroundColor: '#5f6368', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '8px',
                    fontSize: '15px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#4a4d51'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#5f6368'}
                >
                  ✖️ Batal
                </button>
              </>
            ) : (
              <button
                onClick={addNote}
                style={{ 
                  width: '100%',
                  padding: '12px 24px', 
                  backgroundColor: '#4285f4', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '8px',
                  fontSize: '15px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#3367d6'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#4285f4'}
              >
                ➕ Tambah Catatan
              </button>
            )}
          </div>
        </div>

        {/* Search Section */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '12px', 
          padding: '16px 20px',
          marginBottom: '16px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <span style={{ fontSize: '18px' }}>🔍</span>
          <input
            type="text"
            placeholder="Cari catatan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              flex: 1,
              padding: '8px 0', 
              border: 'none',
              fontSize: '15px',
              outline: 'none'
            }}
          />
        </div>

        {/* Info */}
        <p style={{ 
          fontSize: '14px', 
          color: '#5f6368', 
          marginBottom: '16px',
          paddingLeft: '4px'
        }}>
          Total: {filteredNotes.length} catatan
          {searchTerm && ` (dari ${notes.length} catatan)`}
        </p>

        {/* Notes List */}
        {filteredNotes.length === 0 ? (
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '12px', 
            padding: '60px 20px',
            textAlign: 'center',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
            <p style={{ 
              fontSize: '18px', 
              color: '#5f6368', 
              margin: '0 0 8px 0',
              fontWeight: '500'
            }}>
              {searchTerm ? 'Belum ada catatan' : 'Belum ada catatan'}
            </p>
            <p style={{ fontSize: '14px', color: '#9aa0a6', margin: 0 }}>
              {searchTerm ? 'Tidak ada catatan yang cocok dengan pencarian' : 'Mulai tambahkan catatan baru!'}
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                style={{ 
                  backgroundColor: 'white', 
                  borderRadius: '12px', 
                  padding: '20px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  transition: 'box-shadow 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)'}
                onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}
              >
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'flex-start',
                  marginBottom: '12px' 
                }}>
                  <h3 style={{ 
                    margin: 0, 
                    fontSize: '18px', 
                    fontWeight: '600',
                    color: '#1a1a1a',
                    flex: 1
                  }}>
                    {note.title}
                  </h3>
                  <div style={{ display: 'flex', gap: '8px', marginLeft: '16px' }}>
                    <button
                      onClick={() => startEdit(note)}
                      style={{ 
                        padding: '6px 16px', 
                        backgroundColor: '#4285f4', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseOver={(e) => e.target.style.backgroundColor = '#3367d6'}
                      onMouseOut={(e) => e.target.style.backgroundColor = '#4285f4'}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => deleteNote(note.id)}
                      style={{ 
                        padding: '6px 16px', 
                        backgroundColor: '#ea4335', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseOver={(e) => e.target.style.backgroundColor = '#c5372c'}
                      onMouseOut={(e) => e.target.style.backgroundColor = '#ea4335'}
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                </div>
                
                <p style={{ 
                  margin: '0 0 12px 0', 
                  color: '#3c4043',
                  fontSize: '15px',
                  lineHeight: '1.6',
                  whiteSpace: 'pre-wrap'
                }}>
                  {note.content}
                </p>
                
                <p style={{ 
                  fontSize: '13px', 
                  color: '#9aa0a6', 
                  margin: 0 
                }}>
                  {formatDate(note.createdAt)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}