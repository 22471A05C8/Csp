const express = require('express');
const router = express.Router();
const connection = require('./connection');
const cors = require('cors');

router.use(cors())
// Get all students (for example purposes)
router.get('/get', (req, res) => {
    var query = "SELECT * FROM student";
    connection.query(query, (err, results) => {
        if (!err) {
            return res.status(200).json(results);
        }
        else {
            return res.status(500).json(err);
        }
    });
});

// Delete a student by name
router.delete('/student/:name', (req, res) => {
    const studentId = req.params.name;
    var query = "DELETE FROM student WHERE name = ?";
    connection.query(query, [studentId], (err, result) => {
        if (err) {
            console.error('Error deleting data: ', err);
            return res.status(500).send('Error deleting data', err);
        }
        console.log('Data deleted successfully');
        res.status(200).send('Data deleted successfully');
    });
});

// Update a student by name
router.patch('/update', (req, res) => {
    let user = req.body;
    var query = "UPDATE student SET age = ? WHERE name = ?";
    connection.query(query, [user.age, user.name], (err, results) => {
        if (!err) {
            if (results.affectedRows == 0) {
                return res.status(404).json({ message: "User name not found" });
            }
            return res.status(200).json({ message: "User updated successfully" });
        } else {
            return res.status(500).json({ error: err.message });
        }
    });
});

// Insert a new student
router.post('/use', (req, res) => {
    const use = req.body;
    var query = "INSERT INTO student (name, age) VALUES (?, ?)";
    connection.query(query, [use.name, use.age], (err) => {
        if (err) {
            console.error('Error inserting data: ', err);
            return res.status(500).send('Error inserting data', err);
        } else {
            console.log('Data inserted successfully');
            res.status(200).send('Data inserted successfully');
        }
    });
});

// Register a new user
router.post('/registration', (req, res) => {
    const { username,email,password } = req.body;
    const query = "INSERT INTO registration (username,email,password) VALUES (?, ?, ?)";
    connection.query(query, [username,email,password], (err) => {
      if (err) {
        console.error('Error registering user: ', err);
        return res.status(500).send('Error registering user');
      } else {
        console.log('User registered successfully');
        return res.status(200).send('User registered successfully');
      }
    });
  })
  router.get('/users', (req, res) => {
    const query = "SELECT * FROM registration";
    connection.query(query, (err, results) => {
      if (err) {
        console.error('Error fetching users: ', err);
        return res.status(500).send('Error fetching users');
      }
      res.status(200).json(results);
    });
  });
  
  // Update a user


// Get all users
router.get('/users', (req, res) => {
    const query = "SELECT * FROM registration";
    connection.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching users: ', err);
            return res.status(500).json({ message: 'Error fetching users', error: err.message });
        }
        res.status(200).json(results);
    });
});

// Get a user by ID
router.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const query = "SELECT * FROM registration WHERE id = ?";
    connection.query(query, [userId], (err, results) => {
        if (err) {
            console.error('Error fetching user: ', err);
            return res.status(500).json({ message: 'Error fetching user', error: err.message });
        }
        if (results.length > 0) {
            res.status(200).json(results[0]);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    });
});

// Update a user by ID
router.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const { username,email,password } = req.body;
    const query = "UPDATE registration SET username = ?,  email = ? ,password = ? WHERE id = ?";
    connection.query(query, [username, email, password, userId], (err, results) => {
        if (err) {
            console.error('Error updating user: ', err);
            return res.status(500).json({ message: 'Error updating user', error: err.message });
        }
        if (results.affectedRows > 0) {
            res.status(200).json({ message: 'User updated successfully' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    });
});

// Delete a user by ID
router.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const query = "DELETE FROM registration WHERE id = ?";
    connection.query(query, [userId], (err, results) => {
        if (err) {
            console.error('Error deleting user: ', err);
            return res.status(500).json({ message: 'Error deleting user', error: err.message });
        }
        if (results.affectedRows > 0) {
            res.status(200).json({ message: 'User deleted successfully' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    });
});
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    const query = "SELECT username FROM registration WHERE email = ? AND password = ?";
    connection.query(query, [email, password], (err, results) => {
        if (err) {
            console.error('Error logging in: ', err);
            return res.status(500).send('Error logging in');
        } else if (results.length > 0) {
            console.log('Login successful');
            return res.status(200).json({ message: 'Login successful', username: results[0].username });
        } else {
            return res.status(401).send('Incorrect email or password');
        }
    });
})












router.post('/pesticide', (req, res) => {
    const { pesticide, target_pest_group } = req.body;
    const query = 'INSERT INTO pesticide (PESTICIDE, TARGET_PEST_GROUP) VALUES (?, ?)';
    connection.query(query, [pesticide, target_pest_group], (err, results) => {
      if (err) return res.status(500).send(err);
      res.status(201).json({ id: results.insertId, pesticide, target_pest_group });
    });
  });
  
  // READ
  router.get('/pesticide', (req, res) => {
    connection.query('SELECT * FROM pesticide', (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    });
  });
  
  // UPDATE
  router.put('/users:id', (req, res) => {
    const { id } = req.params;
    const { pesticide, target_pest_group } = req.body;
    const query = 'UPDATE pesticide SET PESTICIDE = ?, TARGET_PEST_GROUP = ? WHERE ID = ?';
    connection.query(query, [pesticide, target_pest_group, id], (err, results) => {
      if (err) return res.status(500).send(err);
      res.json({ id, pesticide, target_pest_group });
    });
  });
  
  // DELETE
  router.delete('/user:id', (req, res) => {
    const { id } = req.params;
    connection.query('DELETE FROM pesticide WHERE ID = ?', [id], (err, results) => {
      if (err) return res.status(500).send(err);
      res.status(204).send();
    });
  });



  
  // GET all fertilizer
  router.get('/fertilizer', (req, res) => {
      const query = 'SELECT * FROM fertilizer';
      connection.query(query, (err, results) => {
          if (err) {
              console.error('Error fetching fertilizer:', err);
              return res.status(500).json({ message: 'Error fetching fertilizer', error: err.message });
          }
          res.status(200).json(results);
      });
  });
  
  // GET a fertilizer by SI_NO
  router.get('/fertilizer/:si_no', (req, res) => {
      const si_no = req.params.si_no;
      const query = 'SELECT * FROM fertilizer WHERE SI_NO = ?';
      connection.query(query, [si_no], (err, results) => {
          if (err) {
              console.error('Error fetching fertilizer:', err);
              return res.status(500).json({ message: 'Error fetching fertilizer', error: err.message });
          }
          if (results.length > 0) {
              res.status(200).json(results[0]);
          } else {
              res.status(404).json({ message: 'Fertilizer not found' });
          }
      });
  });
  
 
  router.post('/fertilizer', (req, res) => {
    const { name_of_fertilizer , nitrozen_content, potassium_content, phosphorus_content, name_of_crops_used } = req.body;
    const query = "INSERT INTO fertilizer (name_of_fertilizer , nitrozen_content, potassium_content, phosphorus_content, name_of_crops_used) VALUES (?, ?, ?,?,?)";
    connection.query(query, [name_of_fertilizer , nitrozen_content, potassium_content, phosphorus_content, name_of_crops_used], (err) => {
      if (err) {
        console.error('Error entering data: ', err);
        return res.status(500).send('Error entering data');
      } else {
        console.log('data enter successfully');
        return res.status(200).send('data enter successfully');
      }
    });
  })













  // PUT (UPDATE) a fertilizer by SI_NO
  router.put('/fertilizer/:si_no', (req, res) => {
      const si_no = req.params.si_no;
      const { name_of_fertilizer, nitrozen_content, potassium_content, phosphorus_content, name_of_crops_used } = req.body;
      const query = 'UPDATE fertilizer SET NAME_OF_FERTILIZER = ?, NITROZEN_CONTENT = ?, POTASSIUM_CONTENT = ?, PHOSPHORUS_CONTENT = ?, NAME_OF_CROPS_USED = ? WHERE SI_NO = ?';
      connection.query(query, [name_of_fertilizer, nitrozen_content, potassium_content, phosphorus_content, name_of_crops_used, si_no], (err, results) => {
          if (err) {
              console.error('Error updating fertilizer:', err);
              return res.status(500).json({ message: 'Error updating fertilizer', error: err.message });
          }
          if (results.affectedRows > 0) {
              res.status(200).json({ message: 'Fertilizer updated successfully' });
          } else {
              res.status(404).json({ message: 'Fertilizer not found' });
          }
      });
  });
  
  // DELETE a fertilizer by SI_NO
  router.delete('/fertilizer/:si_no', (req, res) => {
      const si_no = req.params.si_no;
      const query = 'DELETE FROM fertilizer WHERE SI_NO = ?';
      connection.query(query, [si_no], (err, results) => {
          if (err) {
              console.error('Error deleting fertilizer:', err);
              return res.status(500).json({ message: 'Error deleting fertilizer', error: err.message });
          }
          if (results.affectedRows > 0) {
              res.status(200).json({ message: 'Fertilizer deleted successfully' });
          } else {
              res.status(404).json({ message: 'Fertilizer not found' });
          }
      });
  });
  
  module.exports = router;