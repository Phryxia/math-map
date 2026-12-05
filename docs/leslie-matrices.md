# Leslie 행렬

# 개요

**Leslie 행렬(Leslie matrix)** 은 나이대별 개체 수를 한 번의 번식기 뒤의 나이대별 개체 수로 옮기는 행렬이다. 어린 개체는 새끼를 하나 낳고 절반만 살아남아 어른이 되며, 어른은 새끼를 넷 낳고 죽는 개체군이 있으면, 처음에 어떻게 섞여 있든 몇 해 뒤 개체 수가 해마다 두 배가 되고 어린 개체와 어른의 비가 $4:1$ 로 고정된다. 이 성장률과 비율은 행렬의 가장 큰 고윳값과 그 고유벡터로 계산된다.

# 직관

개체를 어린 개체와 어른 두 나이대로 나누고, 해 $t$ 의 두 수를 열벡터 $x_t=(y_t,a_t)$ 로 쓴다. 어린 개체는 하나씩, 어른은 넷씩 새끼를 낳고, 어린 개체의 절반이 살아 어른이 되며 어른은 번식 뒤 죽는다. 다음 해의 수는 다음과 같다.

$$\begin{pmatrix}y_{t+1}\cr a_{t+1}\end{pmatrix}=\begin{pmatrix}1&4\cr 1/2&0\end{pmatrix}\begin{pmatrix}y_t\cr a_t\end{pmatrix}$$

어린 개체 $10$ 마리에서 시작하면 $(10,0)$, $(10,5)$, $(30,5)$, $(50,15)$, $(110,25)$, $(210,55)$ 가 된다. 총수는 $10,15,35,65,135,265$ 로 해마다 두 배에 가까워지고, 어린 개체와 어른의 비는 $210:55\approx 3.8$ 에서 $4$ 로 다가간다. 행렬의 고윳값은 $\lambda^2-\lambda-2=0$ 의 근 $2$ 와 $-1$ 이고, 고윳값 $2$ 의 고유벡터가 $(4,1)$ 이다.

# 정의

나이대가 $k$ 개인 개체군에서 나이대 $i$ 의 개체가 한 기간에 낳는 새끼 수의 평균을 $f_i\ge 0$, 나이대 $i$ 의 개체가 나이대 $i+1$ 로 살아남는 비율을 $0\lt s_i\le 1$ 이라 하자. **Leslie 행렬** 은 첫 행이 $(f_1,\dots,f_k)$ 이고 바로 아래 대각선이 $(s_1,\dots,s_{k-1})$ 이며 나머지 성분이 $0$ 인 $k\times k$ 행렬 $L$ 이다[^1]. 나이대별 개체 수 $x_t$ 는 $x_{t+1}=Lx_t$ 를 따른다.

직관 절에서는 $k=2$, $f_1=1$, $f_2=4$, $s_1=1/2$ 이다.

# 성질

## Perron 근과 안정 나이 분포

$f_k\gt 0$ 이면 $L$ 은 기약이고, 서로 이웃한 두 나이대에서 $f_i$, $f_{i+1}$ 이 모두 양수이면 원시적이다. 원시적이면 [Perron–Frobenius 정리](perron-frobenius.md)로 다른 고윳값보다 절댓값이 큰 양의 고윳값 $\lambda$ 와 양의 고유벡터 $w$ 가 있고, 0 이 아닌 음이 아닌 모든 초깃값에서 $x_t/\lambda^t$ 가 $w$ 의 양수배로 수렴한다. $\lambda$ 를 **장기 성장률(asymptotic growth rate)**, $w$ 의 비율을 **안정 나이 분포(stable age distribution)** 라 한다.

## Euler–Lotka 방정식

나이대 $i$ 까지 살아남는 비율을 $\ell_1=1$, $\ell_i=s_1\cdots s_{i-1}$ 로 두면 $\lambda$ 는 다음 방정식의 유일한 양의 근이다.

$$\sum_{i=1}^k f_i\thinspace\ell_i\thinspace\lambda^{-i}=1$$

특성다항식 $\det(\lambda I-L)$ 을 첫 행으로 전개하면 $\lambda^k-\sum_i f_i\ell_i\lambda^{k-i}$ 이므로 이 방정식이 나온다. 좌변이 $\lambda\gt 0$ 에서 감소하므로 양의 근은 하나다. 직관 절에서는 $1\cdot 1/2+4\cdot\frac12/4=1$ 로 $\lambda=2$ 가 근이다. 좌변에 $\lambda=1$ 을 넣은 값 $\sum_i f_i\ell_i$ 는 한 개체가 평생 낳는 새끼 수의 평균이고, 이 값이 $1$ 보다 큰 것과 $\lambda\gt 1$ 이 동치다.

## 안정 나이 분포의 식

$w_1=1$ 로 두면 $w_i=\ell_i\lambda^{1-i}$ 다. $Lw=\lambda w$ 의 아래 행들이 $s_iw_i=\lambda w_{i+1}$ 이기 때문이다. 직관 절에서는 $w=(1,1/4)$, 곧 $4:1$ 이다.

# 활용

- 개체군 생태학과 인구학. 보호 대상 종에서 어느 나이대의 생존율을 올리는 것이 $\lambda$ 를 가장 크게 올리는지를 $\lambda$ 의 $f_i$, $s_i$ 에 대한 민감도로 계산한다.
- [다형 분지과정](multitype-branching-processes.md). 출산과 생존이 확률적이면 Leslie 행렬은 나이대를 형으로 둔 다형 분지과정의 평균 행렬이고, 살아남은 개체군의 나이 비율이 안정 나이 분포로 간다.
- [거듭제곱법](power-iteration.md). 직관 절의 반복 $x_{t+1}=Lx_t$ 는 $L$ 의 가장 큰 고윳값을 찾는 거듭제곱법과 같다. 수렴 속도는 두 번째로 큰 고윳값의 절댓값과 $\lambda$ 의 비로 정해지고, 직관 절에서는 $1/2$ 이다.

[^1]: P. H. Leslie, *On the use of matrices in certain population mathematics*, Biometrika **33** (1945), 183–212.

# 연관 문서

## 선수지식

- [Perron–Frobenius 정리](perron-frobenius.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #probability #analysis
