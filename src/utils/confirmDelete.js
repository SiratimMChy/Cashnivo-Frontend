import Swal from 'sweetalert2';

export const confirmDelete = (text = "You won't be able to revert this!") => {
    return Swal.fire({
        title: 'Are you sure?',
        text,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel',
        buttonsStyling: false,
        customClass: {
            popup: '!bg-base-100 !text-base-content rounded-2xl border border-base-content/10 shadow-2xl p-6',
            title: '!text-base-content font-extrabold text-xl',
            htmlContainer: '!text-base-content/70 text-sm',
            icon: '!border-blue-600 !text-blue-600',
            actions: 'flex gap-3 mt-4',
            confirmButton: 'btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none rounded-lg px-5 font-semibold',
            cancelButton: 'btn btn-outline border-base-content/20 text-base-content hover:bg-base-200 rounded-lg px-5 font-semibold',
        },
    });
};
