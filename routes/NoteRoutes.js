    const { NoteData } = require('../models/NoteSchema');
    const { CategoryData } = require('../models/CategorySchema');
    const { checktoken } = require('../fCheckToken');

    // GET notes - Get all notes for authenticated user
    const getNotes = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({ message: "Not authenticated" });
        const notes = await NoteData.find({ ownerUsername: user.username });
        return res.json(notes);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    // GET notes by id - Get a specific note
    const getNoteById = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({ message: "Not authenticated" });

        const note = await NoteData.findOne({ _id: req.params.id, ownerUsername: user.username });
        if (!note) return res.status(404).json({ message: "Note not found" });
        res.json(note);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    // POST notes - Create new note
    const createNote = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({ message: "Not authenticated" });

        const { title, content, categoryName } = req.body;
        if (!title || !content) {
        return res.status(400).json({ message: "Title and content required" });
        }

        if (categoryName) {
        const category = await CategoryData.findOne({ name: categoryName, ownerUsername: user.username });
        if (!category) return res.status(400).json({ message: "Unknown category for this user" });
        }

        const newNote = new NoteData({
        title,
        content,
        ownerUsername: user.username,
        categoryName: categoryName || null,
        });

        await newNote.save();
        res.json(newNote);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    // PUT notes by id - Replace all fields
    const updateNote = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({ message: "Not authenticated" });

        const { title, content, categoryName } = req.body;
        if (!title || !content) {
        return res.status(400).json({ message: "Title and content required" });
        }

        if (categoryName) {
        const category = await CategoryData.findOne({ name: categoryName, ownerUsername: user.username });
        if (!category) return res.status(400).json({ message: "Unknown category for this user" });
        }

        const note = await NoteData.findOneAndUpdate(
        { _id: req.params.id, ownerUsername: user.username },
        { title, content, categoryName: categoryName || null },
        { new: true }
        );

        if (!note) return res.status(404).json({ message: "Note not found" });
        res.json(note);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    // PATCH notes by id - Update only provided fields
    const patchNote = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({ message: "Not authenticated" });

        const updates = req.body;

        if (updates.categoryName) {
        const category = await CategoryData.findOne({ name: updates.categoryName, ownerUsername: user.username });
        if (!category) return res.status(400).json({ message: "Unknown category for this user" });
        }

        const note = await NoteData.findOneAndUpdate(
        { _id: req.params.id, ownerUsername: user.username },
        updates,
        { new: true }
        );

        if (!note) return res.status(404).json({ message: "Note not found" });
        res.json(note);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    // DELETE notes id
    const deleteNote = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({ message: "Not authenticated" });

        const note = await NoteData.findOneAndDelete({ _id: req.params.id, ownerUsername: user.username });
        if (!note) return res.status(404).json({ message: "Note not found" });

        res.json({ ok: true });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    module.exports = {
    getNotes,
    getNoteById,
    createNote,
    updateNote,
    patchNote,
    deleteNote
    };
