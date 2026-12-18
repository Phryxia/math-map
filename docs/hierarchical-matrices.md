# 계층 행렬

# 개요

**계층 행렬(hierarchical matrix)** 은 큰 꽉 찬 행렬을 크기가 서로 다른 블록으로 나누고, 대각선에서 멀리 떨어진 블록을 계수가 낮은 행렬로 저장하는 형식이다. 직선 위에 점 백만 개가 있고 두 점 사이의 상호작용이 거리로 정해지면, 상호작용을 모두 적은 행렬은 성분이 $10^{12}$ 개라 저장할 수 없다. 멀리 떨어진 두 무리의 점 사이에서는 상호작용이 거의 같은 꼴로 줄어들어 그 블록이 계수 $1$ 이나 $2$ 인 행렬에 가깝다. 계층 행렬은 그런 블록을 열 몇 개와 행 몇 개의 곱으로만 저장해, 저장량과 행렬-벡터 곱의 비용을 $n\log n$ 에 비례하는 정도로 줄인다.

# 직관

점 $0,1,\dots,n-1$ 사이의 상호작용을 $K_{ij}=1/(1+\vert i-j\vert)$ 로 둔다. 점 $0,1,2,3$ 과 점 $8,9,10,11$ 사이의 블록은 다음 행렬이다.

$$
\begin{pmatrix}1/9&1/10&1/11&1/12\cr 1/8&1/9&1/10&1/11\cr 1/7&1/8&1/9&1/10\cr 1/6&1/7&1/8&1/9\end{pmatrix}
$$

이 블록의 특이값은 $0.467$, $0.0077$, $0.000076$, $0.00000037$ 이다. [특이값 분해](singular-value-decomposition.md)의 첫 항 하나만 남기면 블록을 벡터 두 개, 곧 수 $8$ 개로 저장하고, 오차 행렬의 가장 큰 특이값은 둘째 특이값 $0.0077$ 이다. 둘째 항까지 남기면 그 값이 $0.000076$ 이다.

블록과 블록 사이의 거리를 함께 키우면 필요한 계수는 늘지 않는다. 점 $16$ 개와 그로부터 $16$ 만큼 떨어진 점 $16$ 개의 블록, 점 $64$ 개와 $64$ 만큼 떨어진 점 $64$ 개의 블록에서 둘째 특이값을 첫째로 나눈 값은 $0.022$, $0.024$ 이고, 셋째를 첫째로 나눈 값은 $0.00039$, $0.00044$ 다. 블록의 크기와 상관없이 계수 $2$ 로 자르면 상대오차가 $0.0005$ 아래다.

그래서 행렬을 나눌 때 블록의 크기와 거리를 함께 본다. 전체 행렬을 네 블록으로 나누고, 두 점 무리가 그 무리의 크기 이상 떨어진 블록은 더 나누지 않고 계수 $2$ 로 저장한다. 그렇지 않은 블록은 다시 넷으로 나누고, $2\times 2$ 까지 작아지면 성분을 그대로 저장한다. $n=1024$ 에서 성분 $1{,}048{,}576$ 개 대신 수 $92{,}200$ 개를 저장한다.

# 정의

## 클러스터 나무

번호 집합 $\lbrace 0,\dots,n-1\rbrace$ 를 뿌리로 두고, 각 마디를 원소가 정해진 수 이하가 될 때까지 둘로 나눈 이진 나무를 **클러스터 나무(cluster tree)** 라 한다. 각 마디 $\tau$ 는 점의 무리이고, 점들이 놓인 공간에서 지름 $\mathrm{diam}(\tau)$ 와 두 무리 사이의 거리 $\mathrm{dist}(\tau,\sigma)$ 를 잰다. 직관 절에서 점 $i$ 가 구간 $\lbrack i,i+1)$ 을 차지한다고 보면 $\tau=\lbrace 0,1,2,3\rbrace$ 는 구간 $\lbrack 0,4)$ 이고 지름이 $4$ 다.

## 허용 조건

$\eta\gt 0$ 에 대해 블록 $\tau\times\sigma$ 가 다음 부등식을 만족하면 **허용(admissible)** 이라 한다.

$$
\min\bigl(\mathrm{diam}(\tau),\mathrm{diam}(\sigma)\bigr)\le\eta\thinspace\mathrm{dist}(\tau,\sigma)
$$

직관 절의 블록은 $\lbrack 0,4)$ 와 $\lbrack 8,12)$ 사이이므로 지름이 $4$, 거리가 $4$ 이고 $\eta=1$ 에서 허용이다. 이웃한 $\lbrack 0,4)$ 와 $\lbrack 4,8)$ 은 거리가 $0$ 이라 허용이 아니다.

## 계층 행렬

뿌리의 블록 $\lbrace 0,\dots,n-1\rbrace^2$ 에서 시작해, 허용인 블록은 그대로 두고, 허용이 아닌 블록은 두 무리를 각각 자식으로 나눈 네 블록으로 나눈다. 허용이 아니면서 더 나눌 수 없는 블록도 그대로 둔다. 이렇게 얻은 블록의 모임을 **블록 클러스터 나무(block cluster tree)** 의 잎이라 한다.

$n\times n$ 행렬 $M$ 이 허용인 잎 $\tau\times\sigma$ 마다 다음 꼴이면 계수 $k$ 의 계층 행렬이다.

$$
M\vert_{\tau\times\sigma}=U_{\tau\sigma}V_{\tau\sigma}^{\mathsf T}
$$

$U_{\tau\sigma}$ 는 $\vert\tau\vert\times k$ 행렬, $V_{\tau\sigma}$ 는 $\vert\sigma\vert\times k$ 행렬이다. 허용이 아닌 잎에서는 성분을 그대로 저장한다. 직관 절의 $n=1024$ 분할에서 허용인 잎이 $3012$ 개, 성분을 저장하는 $2\times 2$ 잎이 $1534$ 개다.

# 성질

## 저장량과 곱의 비용

한 마디 $\tau$ 가 행 쪽으로 들어가는 잎의 개수가 $C$ 이하이고 나무의 깊이가 $O(\log n)$ 이면, 계수 $k$ 의 계층 행렬의 저장량과 행렬-벡터 곱의 곱셈 수는 $O(Ckn\log n)$ 이다[^1].

증명은 나무의 한 층에서 마디들이 $\lbrace 0,\dots,n-1\rbrace$ 를 겹치지 않게 나눈다는 데서 시작한다. 그래서 한 층의 마디 크기의 합이 $n$ 이다. 잎 $\tau\times\sigma$ 하나는 $k(\vert\tau\vert+\vert\sigma\vert)$ 개의 수를 저장하고, 한 마디가 드는 잎이 $C$ 개 이하이므로 한 층의 저장량은 $2Ckn$ 이하다. 층이 $O(\log n)$ 개다. 곱 $Mx$ 는 잎마다 $U(V^{\mathsf T}x\vert_\sigma)$ 를 계산하므로 곱셈 수가 저장량과 같다.

## 허용 블록의 근사 오차

$K(x,y)=1/(1+\vert x-y\vert)$ 이고 $\tau$ 의 점이 모두 $\sigma$ 의 점보다 왼쪽에 있다고 하자. $c$ 를 $\tau$ 의 가운데 점으로 두고 [Taylor 정리](taylor-theorem.md)의 전개를 $x$ 에 대해 하면 다음 급수가 나온다.

$$
\frac1{1+y-x}=\sum\frac{(x-c)^l}{(1+y-c)^{l+1}}
$$

합은 $l=0,1,2,\dots$ 에 걸친다. 각 항이 $x$ 의 함수와 $y$ 의 함수의 곱이므로, 처음 $k$ 항을 남긴 블록은 계수가 $k$ 이하다. $d=\mathrm{diam}(\tau)$, $D=\mathrm{dist}(\tau,\sigma)$ 라 하면 $\vert x-c\vert\le d/2$, $1+y-c\ge D+d/2$ 이다. 허용 조건 $d\le\eta D$ 에서 항의 공비가 다음 값 이하다.

$$
q=\frac{d/2}{D+d/2}\le\frac{\eta}{2+\eta}
$$

그래서 $k$ 항에서 자른 성분마다의 상대오차가 $q^k/(1-q)$ 이하다. $\eta=1$ 이면 $q\le 1/3$ 이고, 이 상한은 블록의 크기 $\vert\tau\vert$ 에 들어 있지 않다. 직관 절에서 블록이 커져도 필요한 계수가 늘지 않은 것이 이 상한에서 나온다.

## 계층 행렬의 산술

두 계층 행렬의 합과 곱은 계수가 커진 계층 행렬이고, 잎마다 특이값 분해로 계수를 다시 $k$ 로 자르면 같은 블록 구조로 돌아온다. 이 잘라내기를 넣어 합, 곱, LU 분해(LU decomposition), 역행렬을 근사하는 비용은 $O(k^2n\log^2 n)$ 이다[^1]. 타원형 편미분방정식을 유한요소로 이산화한 행렬은 희소하지만 그 역행렬은 꽉 차 있고, 그 역행렬이 계층 행렬로 근사된다는 것이 증명되어 있다[^2].

## 적응형 교차 근사

허용인 잎의 $U$, $V$ 를 특이값 분해로 구하려면 블록의 성분을 전부 계산해야 한다. **적응형 교차 근사(adaptive cross approximation)** 는 남은 오차에서 절댓값이 큰 성분의 행과 열을 하나씩 골라 [CUR 분해](cur-decomposition.md)의 교차 근사를 늘려 가고, 블록의 행 $k$ 개와 열 $k$ 개만 계산한다[^3]. 한 잎에서 계산하는 성분이 $k(\vert\tau\vert+\vert\sigma\vert)$ 개여서 행렬을 만드는 비용도 저장량과 같은 크기다.

# 활용

- 경계요소법과 적분방정식. [Green 함수](greens-function.md)를 커널로 한 적분방정식을 이산화하면 꽉 찬 행렬이 나오고, 이 행렬을 적응형 교차 근사로 계층 행렬로 만들어 반복법으로 푼다.
- [전처리](preconditioning.md). [유한요소법](finite-element-method.md)의 강성행렬의 근사 역행렬이나 근사 LU 인수를 계층 행렬 산술로 만들어 반복법의 전처리 행렬로 쓴다.
- [Gauss 과정](gaussian-processes.md). 공분산 행렬이 거리로 정해지는 커널 행렬이어서, 계층 행렬로 저장하면 행렬식과 선형계 풀이를 근사적으로 빠르게 한다.
- [빠른 다중극 방법](fast-multipole-method.md). 같은 Taylor 전개 대신 다중극 전개를 쓰고, 자식 마디의 기저를 부모 마디에서 다시 쓰는 중첩 기저로 비용을 $O(n)$ 으로 낮춘다. 계층 행렬에 이 중첩 기저를 더한 형식을 ℋ² 행렬(H² matrix)이라 한다.

[^1]: W. Hackbusch, "A sparse matrix arithmetic based on H-matrices. Part I: Introduction to H-matrices", *Computing* 62 (1999), 89–108.

[^2]: M. Bebendorf and W. Hackbusch, "Existence of H-matrix approximants to the inverse FE-matrix of elliptic operators with L∞-coefficients", *Numerische Mathematik* 95 (2003), 1–28.

[^3]: M. Bebendorf, "Approximation of boundary element matrices", *Numerische Mathematik* 86 (2000), 565–589.

# 연관 문서

## 선수지식

- [특이값 분해](singular-value-decomposition.md)
- [CUR 분해](cur-decomposition.md)

## 더 알아보기

- [빠른 다중극 방법](fast-multipole-method.md)

#linear_algebra #algorithms #analysis
