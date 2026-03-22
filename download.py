import urllib.request
url = 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2ViYWEwY2ExMGI3ZTRiYzhiNjM2ZjVlOWEzYWJkZWRkEgsSBxCXlsnB0xEYAZIBIwoKcHJvamVjdF9pZBIVQhMzMDAxNDIzNjU3MTkxNzA0NTQz&filename=&opi=96797242'
urllib.request.urlretrieve(url, 'timeline.html')
print('Downloaded successfully.')
