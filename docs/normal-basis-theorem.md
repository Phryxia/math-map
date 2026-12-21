# 정규 기저 정리

# 개요

**정규 기저 정리(normal basis theorem)** 는 유한 Galois 확대 $L/K$ 에서 원소 하나와 그 켤레 전체가 $L$ 의 $K$ 위 기저가 되게 할 수 있다는 정리다.[^1] $\mathbb Q(i)$ 를 $\mathbb Q$ 위의 벡터 공간으로 볼 때 기저 $1,i$ 를 쓰면 켤레 사상 $a+bi\mapsto a-bi$ 가 두 좌표 가운데 하나의 부호를 바꾼다. 기저를 $1+i$ 와 그 켤레 $1-i$ 로 잡으면 켤레 사상은 두 좌표를 맞바꾸기만 한다. 정규 기저 정리는 이런 기저가 모든 유한 Galois 확대에 있다고 보장하고, 그래서 Galois 군의 작용을 좌표의 자리바꿈으로 계산할 수 있다.

# 직관

$\mathbb Q(i)/\mathbb Q$ 의 Galois 군은 항등사상과 켤레 사상 $\sigma$ 둘이다. 원소 $\beta$ 와 $\sigma(\beta)$ 가 기저가 되는지 세 경우를 본다.

- $\beta=1$ 이면 $\sigma(\beta)=1$ 이라 두 원소가 같고 기저가 아니다.
- $\beta=i$ 이면 $\sigma(\beta)=-i$ 라 둘이 일차종속이다.
- $\beta=1+i$ 이면 $\sigma(\beta)=1-i$ 이고, 두 원소를 $1,i$ 의 좌표로 적은 행렬식 $1\cdot(-1)-1\cdot 1=-2$ 가 $0$ 이 아니므로 기저다.

이 기저에서 $a(1+i)+b(1-i)$ 에 $\sigma$ 를 쓰면 $a(1-i)+b(1+i)$ 다. 좌표 $(a,b)$ 가 $(b,a)$ 로 바뀔 뿐이다.

유한체에서도 같은 일이 생긴다. $\mathbb F\_4=\lbrace 0,1,\omega,\omega^2\rbrace$ 에서 $\omega^2=\omega+1$ 이고, $\mathbb F\_4/\mathbb F\_2$ 의 Galois 군은 Frobenius 사상 $x\mapsto x^2$ 이 생성한다. $\beta=\omega$ 이면 켤레가 $\omega^2=\omega+1$ 이고 $\lbrace\omega,\omega+1\rbrace$ 은 $\mathbb F\_2$ 위의 기저다. 이 기저에서 제곱은 두 좌표를 맞바꾸는 일이 된다.

# 정의

## 정규 기저

$L/K$ 를 유한 [Galois 확대](galois-theory.md), $G$ 를 그 Galois 군이라 한다. 어떤 $\beta\in L$ 에 대해 $\lbrace\sigma(\beta):\sigma\in G\rbrace$ 가 $L$ 의 $K$ 위 기저이면, 이 기저를 **정규 기저(normal basis)** 라 한다.[^1] 정규 기저는 Galois 군의 궤도 하나로 이루어진 기저다. 직관 절의 $\lbrace 1+i,1-i\rbrace$ 와 $\lbrace\omega,\omega+1\rbrace$ 이 정규 기저다.

## 정리

모든 유한 Galois 확대는 정규 기저를 갖는다.[^1]

## 군환 가군으로 쓴 꼴

$G$ 의 원소를 형식적으로 일차결합한 $K\lbrack G\rbrack$ 는 환이고, $L$ 은 $G$ 의 작용으로 $K\lbrack G\rbrack$ 가군이다. $\beta$ 가 정규 기저를 낳는 것은 $\sum\_\sigma c\_\sigma\sigma\mapsto\sum\_\sigma c\_\sigma\sigma(\beta)$ 가 $K\lbrack G\rbrack\to L$ 의 동형인 것과 같다. 그래서 정규 기저 정리는 $L$ 이 $K\lbrack G\rbrack$ 가군으로 $K\lbrack G\rbrack$ 자신, 곧 정칙 표현과 동형이라는 진술이다.[^1]

# 성질

## 유한체에서의 증명

$K$ 가 유한체이면 $G$ 는 Frobenius 사상 $\varphi$ 가 생성하는 위수 $n=\lbrack L:K\rbrack$ 의 순환군이다. $\varphi$ 를 $L$ 위의 $K$ 선형사상으로 보면 $\varphi^n=\mathrm{id}$ 다. 지표의 일차독립성(linear independence of characters)으로 $\mathrm{id},\varphi,\dots,\varphi^{n-1}$ 이 $K$ 위에서 일차독립이므로, $\varphi$ 의 최소다항식은 차수가 $n$ 인 $x^n-1$ 이다.[^1]

$L$ 을 $x$ 가 $\varphi$ 로 작용하는 $K\lbrack x\rbrack$ 가군으로 보면, 단항 아이디얼 정역 위의 유한생성 가군의 분류로 최소다항식의 차수가 $\dim\_KL$ 과 같을 때 $L$ 이 원소 하나로 생성된다. 그 생성원 $\beta$ 에 대해 $\beta,\varphi(\beta),\dots,\varphi^{n-1}(\beta)$ 가 기저다.

## 무한체에서의 증명

$K$ 가 무한체이면 [원시원소 정리](primitive-element-theorem.md)로 $L=K(\alpha)$ 다.[^1] $G=\lbrace\sigma\_1,\dots,\sigma\_n\rbrace$ 이고 $\alpha$ 의 최소다항식을 $p$ 라 하면, Lagrange 보간 다항식 $g(x)=p(x)/((x-\alpha)p^\prime(\alpha))$ 는 $x=\alpha$ 에서 $1$, 나머지 켤레 $\sigma\_j(\alpha)$ 에서 $0$ 이다. $g$ 의 계수에 $\sigma\_i$ 를 쓴 다항식을 $g\_i$ 라 하고, $(i,j)$ 성분이 $g\_{ij}$ 인 행렬의 행렬식을 $\Delta(x)$ 라 하자. 여기서 $g\_{ij}$ 는 $g$ 의 계수에 $\sigma\_i\sigma\_j$ 를 쓴 다항식이다. $x=\alpha$ 를 넣으면 각 행과 열에 $1$ 이 하나씩 있는 행렬이라 $\Delta(\alpha)\ne 0$ 이고, 따라서 $\Delta$ 는 $0$ 이 아닌 다항식이다.

$0$ 이 아닌 다항식의 근은 유한 개이고 $K$ 는 무한체이므로 $\Delta(c)\ne 0$ 인 $c\in K$ 가 있다.[^1] $\beta=g(c)$ 로 두면 $\sigma\_i\sigma\_j(\beta)$ 를 $(i,j)$ 성분으로 갖는 행렬의 행렬식이 $\Delta(c)\ne 0$ 이다. 켤레 $\sigma\_j(\beta)$ 들이 일차종속이면 같은 계수의 일차결합에 $\sigma\_i$ 를 차례로 써서 이 행렬의 열이 일차종속이 되므로, 켤레들은 일차독립이고 정규 기저를 이룬다.

## 덧셈군 코호몰로지의 소멸

$L$ 이 $K\lbrack G\rbrack$ 가군으로 $K\lbrack G\rbrack$ 와 동형이면, $L$ 은 자명한 군에서 유도한 가군이 되어 모든 차수에서 $H^q(G,L)=0$ $(q\ge 1)$ 이다. $q=1$ 의 경우가 [Hilbert 정리 90](hilbert-theorem-90.md)의 덧셈판이다.

# 활용

- 유한체의 계산. 유한체 $\mathbb F\_{2^n}$ 의 원소를 정규 기저의 좌표 비트열로 적으면 제곱은 비트열을 한 칸 순환 이동하는 일이 되어, 정규 기저로 하는 산술이 다른 기저보다 대개 빠르다. 그래서 타원곡선 암호처럼 이산 로그에 기대는 암호에서 정규 기저를 쓴다.[^1]
- 원시 정규 기저. 정규 기저를 이루는 원소가 곱셈군의 생성원이기도 한 기저를 원시 정규 기저라 한다. Lenstra 와 Schoof 는 1987 년에 유한체의 모든 확대가 원시 정규 기저를 가진다는 것을 증명했고, 밑체가 소체인 경우는 Davenport 가 먼저 해결했다.[^1]

[^1]: "Normal basis", Wikipedia, https://en.wikipedia.org/wiki/Normal_basis

# 연관 문서

## 선수지식

- [Galois 이론](galois-theory.md)
- [원시원소 정리](primitive-element-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#field_theory #algebra #group_theory
