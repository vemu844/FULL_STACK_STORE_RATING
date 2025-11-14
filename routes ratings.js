const express = require('express');
const router = express.Router();
const pool = require('../db');
const { auth, authorizeRoles } = require('../middleware/auth');

// Submit/Update rating
router.post('/:storeId', auth, authorizeRoles('user'), async(req,res)=>{
  const {storeId} = req.params;
  const {rating} = req.body;
  const userId = req.user.id;

  const exist = await pool.query(
    'SELECT * FROM ratings WHERE user_id=$1 AND store_id=$2',
    [userId, storeId]
  );

  if (exist.rows.length > 0) {
    const updated = await pool.query(
      'UPDATE ratings SET rating=$1 WHERE user_id=$2 AND store_id=$3 RETURNING *',
      [rating, userId, storeId]
    );
    return res.json(updated.rows[0]);
  }

  const newRating = await pool.query(
    'INSERT INTO ratings (user_id,store_id,rating) VALUES ($1,$2,$3) RETURNING *',
    [userId, storeId, rating]
  );

  res.json(newRating.rows[0]);
});

// Store owner view ratings
router.get('/store/:storeId', auth, authorizeRoles('store_owner'), async(req,res)=>{
  const {storeId} = req.params;
  const ratings = await pool.query(
    'SELECT r.rating,u.name as user_name FROM ratings r JOIN users u ON r.user_id=u.id WHERE r.store_id=$1',
    [storeId]
  );
  res.json(ratings.rows);
});

// Average rating
router.get('/store/:storeId/average', auth, async(req,res)=>{
  const {storeId} = req.params;
  const avg = await pool.query(
    'SELECT AVG(rating) as average_rating FROM ratings WHERE store_id=$1',
    [storeId]
  );

  res.json(avg.rows[0]);
});

module.exports = router;
