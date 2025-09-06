    const { CategoryData } = require('../models/CategorySchema');
    const { NoteData } = require('../models/NoteSchema');
    const { checktoken } = require('../fCheckToken');

    // GET categories
    const getCategories = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({error:"Not authenticated message"}); 
        const categories = await CategoryData.find({ ownerUsername: user.username });
        return res.json(categories);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
    };

    // POST categories
    const createCategory = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({error:"Not authenticated message"});

        const { name } = req.body;
        if (!name) {
        return res.status(400).json({ message: "Name required" });
        }

        const newCategory = new CategoryData({
        name,
        ownerUsername: user.username,
        });
        await newCategory.save();
        res.json(newCategory);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    // DELETE categories
    const deleteCategory = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({error:"Not authenticated message"});

        const { id } = req.params;
        const category = await CategoryData.findOne({
        _id: id,
        ownerUsername: user.username,
        });

        if (!category) {
        return res.status(404).json({ message: "Category not found" });
        }

        const notesUsingCategory = await NoteData.findOne({
        categoryName: category.name,
        ownerUsername: user.username,
        });

        if (notesUsingCategory) {
        return res.status(400).json({ message: "Category in use by notes" });
        }

        await CategoryData.deleteOne({ _id: id });
        res.json({ ok: true });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    module.exports = { getCategories, createCategory, deleteCategory };
