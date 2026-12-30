import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from './helper.js';

const NOW = '2030-01-15T10:00';

test('Tiêu chí 1: hủy lịch chưa bắt đầu trong cùng ngày trả về 200 và đổi trạng thái thành "Đã hủy"', async (t) => {
  const app = await startApp(t, NOW);
  const created = await app.book('2030-01-15', '11:00', '12:00');
  assert.equal(created.status, 201);

  const res = await app.cancel(created.body.id);
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'Đã hủy');

  const bookings = await app.list();
  assert.equal(bookings[0].status, 'Đã hủy');
});

test('Tiêu chí 1: hủy lịch ở ngày sau dù giờ nhỏ hơn hiện tại trả về 200 và đổi trạng thái thành "Đã hủy"', async (t) => {
  const app = await startApp(t, NOW);
  const created = await app.book('2030-01-16', '08:00', '09:00');
  assert.equal(created.status, 201);

  const res = await app.cancel(created.body.id);
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'Đã hủy');

  const bookings = await app.list();
  assert.equal(bookings[0].status, 'Đã hủy');
});

test('Tiêu chí 2: hủy lịch đã qua trong cùng ngày trả về 409 và giữ nguyên trạng thái "Đã đặt"', async (t) => {
  const app = await startApp(t, NOW);
  const created = await app.book('2030-01-15', '08:00', '09:00');
  assert.equal(created.status, 201);

  const res = await app.cancel(created.body.id);
  assert.equal(res.status, 409);

  const bookings = await app.list();
  assert.equal(bookings[0].status, 'Đã đặt');
});

test('Tiêu chí 2: hủy lịch ở ngày trước dù giờ lớn hơn hiện tại trả về 409 và giữ nguyên trạng thái "Đã đặt"', async (t) => {
  const app = await startApp(t, NOW);
  const created = await app.book('2030-01-14', '14:00', '15:00');
  assert.equal(created.status, 201);

  const res = await app.cancel(created.body.id);
  assert.equal(res.status, 409);

  const bookings = await app.list();
  assert.equal(bookings[0].status, 'Đã đặt');
});

test('Tiêu chí 2: hủy lịch đã bắt đầu và đang diễn ra trả về 409 và giữ nguyên trạng thái "Đã đặt"', async (t) => {
  const app = await startApp(t, NOW);
  const created = await app.book('2030-01-15', '09:30', '10:30');
  assert.equal(created.status, 201);

  const res = await app.cancel(created.body.id);
  assert.equal(res.status, 409);

  const bookings = await app.list();
  assert.equal(bookings[0].status, 'Đã đặt');
});

test('Tiêu chí 3: hủy lịch bắt đầu đúng thời điểm hiện tại trả về 409 và giữ nguyên trạng thái "Đã đặt"', async (t) => {
  const app = await startApp(t, NOW);
  const created = await app.book('2030-01-15', '10:00', '11:00');
  assert.equal(created.status, 201);

  const res = await app.cancel(created.body.id);
  assert.equal(res.status, 409);

  const bookings = await app.list();
  assert.equal(bookings[0].status, 'Đã đặt');
});
