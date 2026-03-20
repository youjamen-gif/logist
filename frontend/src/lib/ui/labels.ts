export function getRoleLabel(role?: string) {
  switch (role) {
    case 'driver':
      return 'Водитель'
    case 'shipper':
      return 'Грузовладелец'
    case 'dispatcher':
      return 'Диспетчер'
    case 'admin':
      return 'Администратор'
    default:
      return role || 'Неизвестно'
  }
}

export function getStatusLabel(status?: string) {
  switch (status) {
    case 'active':
      return 'Активен'
    case 'blocked':
      return 'Заблокирован'
    case 'pending':
      return 'На проверке'
    case 'open':
      return 'Открыт'
    case 'assigned':
      return 'Назначен'
    case 'completed':
      return 'Завершён'
    default:
      return status || 'Неизвестно'
  }
}

export function getRoleBadgeClass(role?: string) {
  switch (role) {
    case 'driver':
      return 'bg-blue-100 text-blue-700'
    case 'shipper':
      return 'bg-emerald-100 text-emerald-700'
    case 'dispatcher':
      return 'bg-amber-100 text-amber-700'
    case 'admin':
      return 'bg-purple-100 text-purple-700'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

export function getStatusBadgeClass(status?: string) {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-700'
    case 'blocked':
      return 'bg-red-100 text-red-700'
    case 'pending':
      return 'bg-yellow-100 text-yellow-700'
    case 'open':
      return 'bg-blue-100 text-blue-700'
    case 'assigned':
      return 'bg-indigo-100 text-indigo-700'
    case 'completed':
      return 'bg-gray-100 text-gray-700'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

export function getFreightStatusLabel(status?: string | null) {
  switch (status) {
    case 'open':
      return 'Открыт'
    case 'assigned':
      return 'Назначен'
    case 'completed':
      return 'Завершён'
    default:
      return 'Не указан'
  }
}

export function getFreightStatusBadgeClass(status?: string | null) {
  switch (status) {
    case 'open':
      return 'border border-emerald-200 bg-emerald-50 text-emerald-700'
    case 'assigned':
      return 'border border-amber-200 bg-amber-50 text-amber-700'
    case 'completed':
      return 'border border-sky-200 bg-sky-50 text-sky-700'
    default:
      return 'border border-slate-200 bg-slate-100 text-slate-700'
  }
}