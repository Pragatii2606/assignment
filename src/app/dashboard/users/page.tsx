"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Container, TextField, Table, TableHead, TableRow, TableCell, TableBody, TablePagination, CircularProgress, Paper } from '@mui/material';
import Link from 'next/link';
import { useStore } from '@/lib/store';




export default function UsersListPage() {
  const users = useStore((s) => s.users);
  const total = useStore((s) => s.usersTotal);
  const loading = useStore((s) => s.loadingUsers);
  const fetchUsersAction = useStore((s) => s.fetchUsers);

  const [limit, setLimit] = useState(10);
  const [skip, setSkip] = useState(0);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchUsersAction({ limit, skip, q: search });
  }, [limit, skip, search, fetchUsersAction]);

  const handleChangePage = useCallback((event: unknown, newPage: number) => {
    setSkip(newPage * limit);
  }, [limit]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setSkip(0);
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <TextField
        label="Search users"
        fullWidth
        value={search}
        onChange={handleSearchChange}
        sx={{ mb: 2 }}
      />
      {loading ? (
        <CircularProgress />
      ) : (
        <>
          <Paper sx={{ width: '100%', overflowX: 'auto' }}>
            <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Company</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id} hover component={Link} href={`/dashboard/users/${u.id}`} sx={{ textDecoration: 'none' }}>   
                  <TableCell>{u.firstName} {u.lastName}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.gender}</TableCell>
                  <TableCell>{u.phone}</TableCell>
                  <TableCell>{u.company?.name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
            </Table>
          </Paper>
          <TablePagination
            component="div"
            count={total}
            page={skip / limit}
            onPageChange={handleChangePage}
            rowsPerPage={limit}
            rowsPerPageOptions={[5,10,20]}
            onRowsPerPageChange={(e) => { setLimit(parseInt(e.target.value, 10)); setSkip(0); }}
          />
        </>
      )}
    </Container>
  );
}