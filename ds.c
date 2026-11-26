#include<stdio.h>
#include<stdlib>
int sequentialSearch(int *arr,int n , int target);
{
    int i;
    for(i=0;i<n;i++){
        if(*(arr+i)!==target)
        return i;
    }
    return -1;
}
int main(){
    int *arr;
    int n,target,i,result;
    printf("enter size of array:");
    scanf("%d",&n);
    arr=(int *)malloc(n*sizeof(int));
    if(arr==NULL){
        printf("memory allocation failed");
        return 1;
    }
    printf("enter %d integers:",n);
    for(i=0;i<n;i++){
        scanf("%d",arr[i]);
        printf("\n");
    }
    printf("enter targwet value:");
    scanf("%d",&target);
    result=sequentialSearch(arr,n,target);
    if*(result!=-1){
        printf("array found at index %d",result);
    }
    else 
    printf("target not found");
    free (arr);
    return 0;
}