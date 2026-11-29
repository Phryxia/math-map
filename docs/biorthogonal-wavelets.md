# 쌍직교 웨이블릿

# 개요

**쌍직교 웨이블릿(biorthogonal wavelets)** 은 계수를 재는 데 쓰는 파형과 신호를 다시 짓는 데 쓰는 파형을 따로 두고, 두 파형족이 서로 짝이 되게 만든 웨이블릿이다. 측정값 $2,3,4,7,6,4,2,2$ 를 거친 값 넷만으로 근사하면 Haar 웨이블릿은 계단을 그린다. 꺾은선으로 근사하려면 삼각형 모양의 조각을 겹쳐 쌓아야 하는데, 겹친 조각은 서로 직교하지 않아 조각과의 내적으로는 계수가 나오지 않는다. 쌍직교 웨이블릿은 계수를 삼각형이 아닌 짝 파형 $(-\frac18,\frac14,\frac34,\frac14,-\frac18)$ 과의 내적으로 재고, 겹친 삼각형으로 신호를 정확히 되살린다.

# 직관

[리프팅 구성](lifting-scheme.md)의 5/3 웨이블릿은 측정값 $x=(2,3,4,7,6,4,2,2)$ 를 거친 값 $s=(2,4.5,6.5,2)$ 와 세부 $d=(0,2,0,0)$ 로 바꾼다. 세부를 모두 $0$ 으로 두고 역변환하면 짝수 번째 자리에는 $s$ 가, 홀수 번째 자리에는 양옆의 평균이 들어간다. 그 결과 $(2,3.25,4.5,5.5,6.5,4.25,2,2)$ 는 $s$ 를 짝수 번째 자리에 찍고 직선으로 이은 꺾은선이다. 같은 일을 Haar 단계로 하면 쌍마다 평균을 되풀이한 계단 $(2.5,2.5,5.5,5.5,5,5,2,2)$ 가 나온다.

아래 그림의 왼쪽은 $x$ 와 Haar 의 계단, 오른쪽은 $x$ 와 5/3 의 꺾은선이다. 두 근사의 평균은 모두 $x$ 의 평균 $3.75$ 와 같다.

![두 그림 모두 높이 2, 3, 4, 7, 6, 4, 2, 2 인 막대 여덟 개 위에, 왼쪽은 높이 2.5, 5.5, 5, 2 인 계단을, 오른쪽은 높이 2, 4.5, 6.5, 2 를 이은 꺾은선을 겹친 그림](figures/biorthogonal-wavelets-coarse.svg)

꺾은선 근사는 거친 값 $s_k$ 마다 자리 $2k$ 에 놓인 삼각형 $a_k=(\dots,0,\frac12,1,\frac12,0,\dots)$ 를 곱해 더한 것이다. 이웃한 두 삼각형은 자리 $2k+1$ 에서 겹쳐 내적이 $\frac14$ 이므로 직교하지 않는다. 그래서 $s_k$ 는 $x$ 와 $a_k$ 의 내적이 아니고, $x_{2k-2},\dots,x_{2k+2}$ 에 무게 $(-\frac18,\frac14,\frac34,\frac14,-\frac18)$ 을 준 합이다. $k=1$ 이면 다음이 나온다.

$$
-\tfrac18\cdot 2+\tfrac14\cdot 3+\tfrac34\cdot 4+\tfrac14\cdot 7-\tfrac18\cdot 6=4.5
$$

이 무게 벡터를 $\tilde a_k$ 라 하면 $\tilde a_k$ 와 $a_k$ 의 내적은 $\frac14\cdot\frac12+\frac34\cdot 1+\frac14\cdot\frac12=1$ 이고, $\tilde a_k$ 와 $a_{k+1}$ 의 내적은 $\frac14\cdot\frac12-\frac18\cdot 1=0$ 이다. 계수를 재는 벡터와 신호를 짓는 벡터가 서로 다르지만, 짝끼리만 내적이 $1$ 이고 나머지와는 $0$ 이다.

# 정의

## 쌍직교 필터 뱅크

$\ell^2(\mathbb Z)$ 의 두 벡터족 $\lbrace a_k,b_k\rbrace$ 와 $\lbrace\tilde a_k,\tilde b_k\rbrace$ 에서, $a_k$ 와 $\tilde a_k$ 는 저역 필터를, $b_k$ 와 $\tilde b_k$ 는 고역 필터를 $2k$ 칸 옮긴 것이라 하자. 다음이 성립하면 두 족이 **쌍직교(biorthogonal)** 라 한다.

$$
\langle\tilde a_k,a_l\rangle=\langle\tilde b_k,b_l\rangle=\delta_{kl},\qquad\langle\tilde a_k,b_l\rangle=\langle\tilde b_k,a_l\rangle=0
$$

그러면 모든 $x$ 가 다음과 같이 적힌다.

$$
x=\sum_k\langle x,\tilde a_k\rangle a_k+\sum_k\langle x,\tilde b_k\rangle b_k
$$

$\tilde a_k$, $\tilde b_k$ 를 분석 벡터, $a_k$, $b_k$ 를 합성 벡터라 한다. 두 족이 같으면 정규직교 기저이고 [웨이블릿 변환](wavelet-transform.md)의 정규직교 필터 뱅크다.

5/3 웨이블릿의 네 벡터는 다음과 같다. 둘째 열은 성분의 가운데 값이 놓이는 자리다.

| 벡터 | 가운데 자리 | 성분 |
| --- | --- | --- |
| 분석 저역 $\tilde a_k$ | $2k$ | $-\frac18,\frac14,\frac34,\frac14,-\frac18$ |
| 분석 고역 $\tilde b_k$ | $2k+1$ | $-\frac12,1,-\frac12$ |
| 합성 저역 $a_k$ | $2k$ | $\frac12,1,\frac12$ |
| 합성 고역 $b_k$ | $2k+1$ | $-\frac18,-\frac14,\frac34,-\frac14,-\frac18$ |

$\tilde b_k$ 와 $b_k$ 의 내적은 $\frac18+\frac34+\frac18=1$ 이다. 합성 고역 $b_k$ 는 리프팅 구성에서 $s=0$ 이고 $d_k$ 만 $1$ 인 계수를 역변환한 것이다.

## 쌍직교 웨이블릿

다해상도 분석을 두 개 두고 척도 함수를 $\varphi$, $\tilde\varphi$ 라 하자. 모든 정수 $k,l$ 에 대해 다음이 성립하면 두 다해상도 분석이 쌍직교라 한다.

$$
\int\varphi(t-k)\thinspace\tilde\varphi(t-l)\thinspace dt=\delta_{kl}
$$

각각의 웨이블릿 $\psi$, $\tilde\psi$ 와 $\psi_{j,k}(t)=2^{j/2}\psi(2^jt-k)$ 에 대해 $\langle\psi_{j,k},\tilde\psi_{j',k'}\rangle=\delta_{jj'}\delta_{kk'}$ 이고, $L^2(\mathbb R)$ 의 함수가 다음과 같이 전개되는 것을 쌍직교 웨이블릿이라 한다.

$$
f=\sum_{j,k}\langle f,\tilde\psi_{j,k}\rangle\thinspace\psi_{j,k}
$$

5/3 웨이블릿의 합성 척도 함수는 $\lbrack -1,1\rbrack$ 에 놓인 높이 $1$ 의 삼각형 함수 $\varphi(t)=\max(0,1-\lvert t\rvert)$ 이고 다음 척도 방정식을 만족한다.

$$
\varphi(t)=\tfrac12\varphi(2t+1)+\varphi(2t)+\tfrac12\varphi(2t-1)
$$

계수 $(\frac12,1,\frac12)$ 가 합성 저역 벡터 $a_k$ 의 성분이다.

# 성질

## 완전 재구성 조건

분석 저역 필터를 $\tilde H(z)$, 합성 저역 필터를 $H(z)$ 라 하자. 각 고역 필터를 반대쪽 저역 필터의 계수에 부호를 번갈아 붙이고 한 칸 옮긴 것으로 정하면, 필터 뱅크가 입력을 그대로 되살리는 것은 다음과 동치다.

$$
\tilde H(z)H(z)+\tilde H(-z)H(-z)=2
$$

곱 $P(z)=\tilde H(z)H(z)$ 의 짝수 번째 계수는 가운데 $1$ 말고 모두 $0$ 이어야 한다. 곧 $P$ 는 [반대역 필터](half-band-filter.md)다. 5/3 웨이블릿에서는 다음이 나온다.

$$
P(z)=\tfrac1{16}\left(-z^3+9z+16+9z^{-1}-z^{-3}\right)
$$

$P$ 의 계수 $-\frac1{16},0,\frac9{16},1,\frac9{16},0,-\frac1{16}$ 은 [4점 세분](four-point-subdivision.md)의 무게다. 거꾸로 반대역 필터 $P$ 를 두 인수로 나누는 방법마다 쌍직교 필터 쌍이 하나씩 나온다. 정규직교 필터 뱅크는 $H=\tilde H$ 인 경우다.

## 대칭과 직교

받침이 콤팩트한 실수 정규직교 웨이블릿 가운데 대칭이거나 반대칭인 것은 Haar 웨이블릿뿐이다[^1]. 쌍직교 웨이블릿은 두 필터가 서로 달라도 되므로 받침이 콤팩트하고 대칭이며 연속인 웨이블릿이 존재한다. 5/3 웨이블릿의 네 벡터가 모두 가운데 자리에 대해 대칭이다.

필터가 대칭이면 유한 길이 신호의 양 끝을 거울처럼 이어 붙여도 끝에서 값이 튀지 않는다. 리프팅 구성의 계산 절차가 끝에서 $e_3$ 과 $d_0$ 을 한 번 더 쓰는 것이 이 거울 이음이다.

## B-스플라인 족

합성 척도 함수를 [B-스플라인](b-splines.md)으로 정하면 길이가 서로 다른 분석 필터가 여럿 짝으로 나온다[^2]. 이 족을 Cohen–Daubechies–Feauveau 웨이블릿(Cohen–Daubechies–Feauveau wavelets)이라 하고, 5/3 웨이블릿은 합성 쪽이 1차 B-스플라인인 삼각형 함수인 경우다. 같은 논문의 9/7 웨이블릿은 분석 쪽과 합성 쪽 웨이블릿이 모두 소멸 모멘트를 네 개씩 가지며 정규직교에 가깝다.

## 리프팅 인수분해

받침이 콤팩트한 쌍직교 필터 뱅크는 모두 리프팅 구성의 예측과 갱신 단계로 인수분해된다. 5/3 웨이블릿은 예측 한 번과 갱신 한 번이고, 9/7 웨이블릿은 예측과 갱신을 두 번씩 하고 배율을 곱한다.

# 활용

- 영상 압축. JPEG 2000(Joint Photographic Experts Group 2000) 표준은 무손실 모드에 정수 5/3 웨이블릿을, 손실 모드에 9/7 웨이블릿을 쓴다. 대칭 필터라서 영상의 테두리를 거울 이음으로 처리한다.
- 지문 압축. 미국 연방수사국의 지문 영상 압축 표준 WSQ(wavelet scalar quantization)는 9/7 쌍직교 웨이블릿으로 영상을 나누고 계수를 양자화한다.
- 보간과 근사. 합성 쪽이 삼각형 함수인 5/3 웨이블릿에서 세부를 버린 근사는 거친 값을 직선으로 이은 꺾은선이고, 합성 쪽이 3차 B-스플라인이면 3차 스플라인 근사다.

[^1]: I. Daubechies, Ten Lectures on Wavelets, SIAM (1992), 8.1 절.

[^2]: A. Cohen, I. Daubechies, J.-C. Feauveau, "Biorthogonal bases of compactly supported wavelets", Communications on Pure and Applied Mathematics 45 (1992), 485–560.

# 연관 문서

## 선수지식

- [리프팅 구성](lifting-scheme.md)

## 더 알아보기

아직 연결한 문서가 없다.

#signal_processing #functional_analysis #analysis
